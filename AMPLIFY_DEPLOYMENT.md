# Deploying to AWS Amplify

This guide will help you deploy your web app to AWS Amplify.

## Prerequisites

1. An AWS account
2. AWS CLI installed and configured (optional, for CLI deployment)
3. Your code pushed to a Git repository (GitHub, GitLab, Bitbucket, or AWS CodeCommit)

## Deployment Options

### Option 1: Deploy via AWS Amplify Console (Recommended)

1. **Go to AWS Amplify Console**
   - Navigate to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Sign in to your AWS account

2. **Connect Your Repository**
   - Click "New app" → "Host web app"
   - Choose your Git provider (GitHub, GitLab, Bitbucket, or AWS CodeCommit)
   - Authorize AWS Amplify to access your repository
   - Select your repository and branch (usually `main` or `master`)

3. **Configure Build Settings**
   - Amplify will auto-detect your `amplify.yml` file
   - The build settings are already configured in `amplify.yml`:
     - Backend: Deploys your Amplify backend using `npx ampx pipeline-deploy`
     - Frontend: Builds using `npm run build` and outputs to `dist/`

4. **Review and Deploy**
   - Review the settings
   - Click "Save and deploy"
   - Amplify will:
     - Install dependencies
     - Deploy your backend (auth, data)
     - Build your frontend
     - Generate `amplify_outputs.json`
     - Deploy everything

5. **Access Your App**
   - Once deployment completes, you'll get a URL like: `https://main.xxxxx.amplifyapp.com`
   - The `amplify_outputs.json` file will be automatically generated and included in your build

### Option 2: Deploy via Amplify CLI

1. **Install Amplify CLI** (if not already installed)
   ```bash
   npm install -g @aws-amplify/cli
   ```

2. **Initialize Amplify Backend**
   ```bash
   npx ampx sandbox
   ```
   This will:
   - Deploy your backend resources (auth, data)
   - Generate `amplify_outputs.json` locally
   - Start a sandbox environment

3. **Deploy to Production**
   ```bash
   npx ampx pipeline-deploy --branch main --app-id YOUR_APP_ID
   ```

4. **Connect to Amplify Hosting**
   - Go to AWS Amplify Console
   - Connect your repository
   - The backend will be deployed automatically via `amplify.yml`

## Important Notes

### Backend Deployment
- Your `amplify/` directory contains the backend configuration
- The backend will be deployed automatically during the Amplify build process
- `amplify_outputs.json` is generated automatically and should NOT be committed to git (it's in `.gitignore`)

### Frontend Configuration
- Your app is configured to automatically use `amplify_outputs.json` when available
- The app will work locally without it, but Amplify services won't be available until deployed
- Once deployed, the file will be generated and your app will be fully configured

### Environment Variables
- If you need environment variables, add them in the Amplify Console:
  - Go to your app → Environment variables
  - Add your variables (they'll be available as `process.env.VARIABLE_NAME`)

### Custom Domain
- After deployment, you can add a custom domain in the Amplify Console
- Go to your app → Domain management → Add domain

## Troubleshooting

### Build Fails
- Check the build logs in Amplify Console
- Ensure all dependencies are in `package.json`
- Verify `amplify.yml` is correct

### Backend Not Deploying
- Ensure you have the correct AWS permissions
- Check that `@aws-amplify/backend-cli` is in `devDependencies`
- Verify `amplify/backend.ts` is properly configured

### Frontend Not Loading
- Check that `dist/` directory is being generated
- Verify `amplify_outputs.json` is being created (check build logs)
- Ensure your routes are configured correctly

## Next Steps

1. **Set up Authentication** (if needed)
   - Your `amplify/auth/resource.ts` is configured for email login
   - You can customize it in the Amplify Console or by editing the file

2. **Set up Data/API** (if needed)
   - Your `amplify/data/resource.ts` has a sample Todo model
   - Customize it for your needs

3. **Monitor Your App**
   - Use Amplify Console to monitor deployments
   - Set up notifications for build status

For more information, visit: https://docs.amplify.aws/

