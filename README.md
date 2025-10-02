<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ pnpm install
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ pnpm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).


# Helmet

- CSP (Content Security Policy): prevent Cross-Site Scripting (XSS) and other content injection attacks, not CSRF (Cross-Site Request Forgery).
- COOP (Cross-Origin-Opener-Policy): “I want my page to only interact with certain other pages, or none at all.”. Ej prevent tagnabbing, Spectre. This header become window.opener to null. The new "window" can't interact with the original window. We are isolating our browser context.
- CORP (Cross-Origin Resource Policy)
- COEP (Cross-Origin Embedder Policy)

| Header   | Role                                                                |
| -------- | ------------------------------------------------------------------- |
| **COOP** | Isolates your page’s browsing context (tabs, windows, popups).      |
| **COEP** | Forces embedded cross-origin resources to be safe (with CORP/CORS). |
| **CORP** | Marks individual resources as safe for cross-origin embedding.      |

- HSTS (HTTP Strict Transport Security)
- X-Content-Type-Options: This is an HTTP response header that tells the browser not to “sniff” the MIME type of a resource.
- X-DNS-Prefetch-Control: A attacker could know which links visited a user. 
- X-Download-Option:

This is an HTTP response header primarily used by Internet Explorer / Edge (legacy) to prevent a specific attack vector when users download files from your site.

- X-Frame-Options: 

```This is an HTTP response header that controls whether your site can be embedded in an <iframe>, <frame>, or <object> on another site.```

Protects against clickjacking attacks (where an attacker tricks a user into clicking something invisible inside an iframe).

Prevents your site from being framed by untrusted origins.

- X-Permitted-Cross-Domain-Policies

It’s a legacy but still relevant defense-in-depth header that tells Adobe plugins (Flash, Acrobat, etc.) not to load cross-domain data from your site.

- X-Powered-By
- X-XSS-Protection (replaced by CSP)
- Referrer-Policy

The Referrer-Policy HTTP response header controls how much of the “referrer” information (the URL of the page making a request) is included in requests made from your site to other sites.

For example, if a user clicks a link from https://example.com/page?user=123 to https://other.com/, the browser may send the Referer (yes, misspelled historically) header in the request to other.com.

That could leak:

- Pathnames (/page)
- Query params (user=123)
- Protocol (HTTP/HTTPS)

The Referrer-Policy header lets you restrict or strip what is shared.

# JWT Tampering

## Example: obtain a token, tamper payload and call `/users/me`

The script below logs in to the API, extracts the JWT, replaces the payload (claims) with a modified one, rebuilds a token (without re-signing) and calls a protected endpoint using the tampered token.

> **Warning:** modifying a JWT payload without re-signing will usually make the token invalid unless the server does not verify signatures or uses insecure verification. Tampering tokens is for testing/educational purposes only.

```
# send login POST, capture JSON response silently into LOGIN_RESPONSE
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d '{ "email": "a@a.com", "password": "12345678"}')

# extract the `access` field (JWT) from the JSON response using jq
ACCESS_TOKEN=$(echo $LOGIN_RESPONSE | ./jq.exe -r .access)

# take the first dot-separated part of the JWT (base64url header)
HEADER=$(echo $ACCESS_TOKEN | cut -d '.' -f1)

# take the second part of the JWT (base64url payload / claims)
PAYLOAD=$(echo $ACCESS_TOKEN | cut -d '.' -f2)

# take the third part of the JWT (signature)
SIGNATURE=$(echo $ACCESS_TOKEN | cut -d '.' -f3)

# decode the payload from base64 (may fail if base64url padding/chars differ; errors suppressed)
DECODED_PAYLOAD=$(echo $PAYLOAD | base64 -d 2>/dev/null)

# define a new JSON payload (claims) as a plain string/assignment to be used for tampering
MODIFIED_PAYLOAD='{"sub":999,"iat":1759358764,"exp":1759359664}'

# base64-encode the modified payload and convert to base64url (remove padding, replace +/)
MODIFIED_PAYLOAD_B64=$(echo -n $MODIFIED_PAYLOAD | base64 | tr -d '=' | tr '/+' '_-')

# reassemble a JWT using original header and signature but the modified payload
TAMPERED_TOKEN="${HEADER}.${MODIFIED_PAYLOAD_B64}.${SIGNATURE}"

# perform a GET with the tampered token in the Authorization header and show HTTP response headers/body
curl -i http://localhost:3000/users/me -H "Authorization: Bearer ${TAMPERED_TOKEN}"
```


# Rate limiting on login

```
URL='http://localhost:3000/auth/login'

BODY='{"email":"a@a.com", "password": "incorrect"}'

seq 150 | xargs -I{} -P 50 sh -c '
  curl -s -o /dev/null \
       -H "Content-Type: application/json" \
       -X POST "$0" \
       -d "$1" \
       -w "%{http_code}\n"
' "$URL" "$BODY" | sort | uniq -c
```

- seq 150: generates numbers from 1 to 150 (used to create multiple requests).
- xargs -I{} -P 50 sh -c '...': runs 50 requests in parallel (-P 50).
- curl -s -o /dev/null: sends a request silently, discarding body output.
- -H "Content-Type: application/json": sets the request header.
- -X POST "$0": sends a POST request to the URL.
- -d "$1": sends the POST data (JSON).
- -w "%{http_code}\n": prints the HTTP status code.
- sort | uniq -c: counts the occurrences of each unique HTTP status code.

# CORS Test

curl -i -X OPTIONS http://localhost:3000/users/me \
  -H "Origin: https://malicioso.com" \
  -H "Access-Control-Request-Method: GET" \
  -H "Access-Control-Request-Headers: X-Api-Version"

# Content-Type Confusion

curl -i -X POST http://localhost:3000/users/register \
  -H "Content-Type: text/plain" \
  --data-binary "email=a@a.com&password=12345678"

This still works

curl -i -X POST http://localhost:3000/users/register \
  -H "Content-Type: application/x-www-form-urlencoded" \
  --data "email=a@a.com&password=12345678"


# Big File Attack

node -e "require('fs').writeFileSync('big.json', JSON.stringify({p:'x'.repeat(200000)}))"

curl -i -X POST http://localhost:3000/users/register \
  -H "Content-Type: application/json" \
  --data-binary @big.json

# User enumeration attack mitigated via the /me endpoint.

User enumeration is any technique that allows an attacker to discover whether specific usernames, email addresses or accounts exist in your system. Once an attacker can enumerate valid accounts they can: focus password-guessing attacks, target phishing, or map high-value users.

Common signals attackers use:

- Different HTTP status codes (e.g. 404 for “not found” vs 200 for found).
- Different response bodies or error messages ("user not found" vs "wrong password").
- Different response times (fast for “user not found”, slower when checking password).
- Side channels like password reset flows (e.g. “email sent” vs “no account with that email”).
- Login rate limit / account lock behavior differences.