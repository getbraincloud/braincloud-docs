// Develop docs: builds the develop branch and publishes it to
// https://docs-internal.braincloudservers.com/ (s3://bcapidocs-dev).
//
// Run by the brainCloud_Docusaurus_Docs_develop job on jenkins.bitheads.com.
// The node24aws-agent pod has Node 24 and aws-cli (Docusaurus 3.9 needs Node >= 20).
pipeline {
    agent { label 'node24aws-agent' }
    options {
        timeout(time: 60, unit: 'MINUTES')
        timestamps()
        disableConcurrentBuilds()
    }
    stages {
        stage('Build') {
            steps {
                // Site name/URL, Algolia search-only key (public) and GA tag
                sh '''
                node --version
                npm install --legacy-peer-deps
                export NODE_OPTIONS="--max-old-space-size=8192"
                sed -i -e 's/__DOCSNAME__/brainCloud Docs (DEV)/g' docusaurus.config.js
                sed -i -e 's/__DOCSURL__/docs-internal/g' docusaurus.config.js
                sed -i -e 's/__APPID__/5T9F73JFG3/g' docusaurus.config.js
                sed -i -e 's/__APIKEY__/354bad2824c5323a9db6ca13b5f1cd9c/g' docusaurus.config.js
                sed -i -e 's/__GTAGID__/G-4GX8EQHRZL/g' docusaurus.config.js
                npm run build
                '''
            }
        }
        stage('Deliver') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'bcapidocs-s3-sync',
                        usernameVariable: 'AWS_ACCESS_KEY_ID', passwordVariable: 'AWS_SECRET_ACCESS_KEY')]) {
                    sh 'AWS_DEFAULT_REGION=us-east-1 aws s3 sync build s3://bcapidocs-dev --delete --only-show-errors'
                }
            }
        }
    }
    post {
        success {
            // Algolia re-index; the index job waits an hour (its quiet period) before it runs.
            build job: 'node_bcdocs_develop_index', wait: false
        }
    }
}
