import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as route53 from "aws-cdk-lib/aws-route53";
import * as acm from "aws-cdk-lib/aws-certificatemanager";
import * as s3 from "aws-cdk-lib/aws-s3";
import * as s3deploy from "aws-cdk-lib/aws-s3-deployment";
import * as cloudfront from "aws-cdk-lib/aws-cloudfront";
import * as route53Targets from "aws-cdk-lib/aws-route53-targets";

interface WebsiteStackProps extends cdk.StackProps {
  domain: string;
  subdomain: string;
  distPath: string;
}

export class DevopsStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: WebsiteStackProps) {
    super(scope, id, props);

    const domain = props.domain;
    const fullSubdomain = `${props.subdomain}.${domain}`;

    // fetch route53 zone
    const zone = route53.HostedZone.fromLookup(this, "zone", {
      domainName: domain,
    });

    // this will create a certificate
    const certificate = new acm.Certificate(this, "certificate", {
      domainName: domain,
      subjectAlternativeNames: [domain, fullSubdomain],
      validation: acm.CertificateValidation.fromDns(zone),
    });

    // viewer certificate
    const viewerCertificate = cloudfront.ViewerCertificate.fromAcmCertificate(
      certificate,
      {
        aliases: [domain, fullSubdomain],
      },
    );

    // bucket where website dist will reside
    const bucket = new s3.Bucket(this, "WebsiteBucket", {
      websiteIndexDocument: "index.html",
      websiteErrorDocument: "404.html",
      publicReadAccess: true,
      blockPublicAccess: {
        blockPublicAcls: false,
        blockPublicPolicy: false,
        ignorePublicAcls: false,
        restrictPublicBuckets: false,
      },
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });

    // next export writes /about as about.html; map clean URLs to those files
    const cleanUrls = new cloudfront.Function(this, "CleanUrlsFunction", {
      runtime: cloudfront.FunctionRuntime.JS_2_0,
      comment: "Rewrite extensionless paths to their exported .html file",
      code: cloudfront.FunctionCode.fromInline(`
function handler(event) {
  var request = event.request;
  var uri = request.uri;
  if (uri !== "/" && uri.split("/").pop().indexOf(".") === -1) {
    request.uri = uri.replace(/\\/+$/, "") + ".html";
  }
  return request;
}`),
    });

    const distro = new cloudfront.CloudFrontWebDistribution(
      this,
      "WebsiteCloudfrontDist",
      {
        viewerCertificate,
        originConfigs: [
          {
            s3OriginSource: {
              s3BucketSource: bucket,
            },
            behaviors: [
              {
                isDefaultBehavior: true,
                functionAssociations: [
                  {
                    function: cleanUrls,
                    eventType: cloudfront.FunctionEventType.VIEWER_REQUEST,
                  },
                ],
              },
            ],
          },
        ],
        // S3 answers 403 for missing keys; serve the site's 404 page instead
        errorConfigurations: [
          {
            errorCode: 403,
            responseCode: 404,
            responsePagePath: "/404.html",
            errorCachingMinTtl: 60,
          },
        ],
      },
    );

    // s3 construct to deploy the website dist content
    new s3deploy.BucketDeployment(this, "WebsiteDeploy", {
      destinationBucket: bucket,
      sources: [
        s3deploy.Source.asset(props.distPath || "../dist", {
          exclude: [".DS_Store"],
        }),
      ],
      distribution: distro,
      distributionPaths: ["/*"],
      memoryLimit: 512,
    });

    new route53.ARecord(this, "route53Domain", {
      zone,
      recordName: domain,
      target: route53.RecordTarget.fromAlias(
        new route53Targets.CloudFrontTarget(distro),
      ),
    });

    new route53.ARecord(this, "route53FullUrl", {
      zone,
      recordName: props.subdomain || "www",
      target: route53.RecordTarget.fromAlias(
        new route53Targets.CloudFrontTarget(distro),
      ),
    });
  }
}
