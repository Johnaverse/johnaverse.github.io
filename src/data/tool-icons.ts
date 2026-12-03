// Tool names (as the data writes them) and their real marks in public/assets/icons, fetched with the tasteskill icon resolver.
const files: Record<string, string> = {
  Terraform: 'terraform', OCI: 'oracle', Cloudflare: 'cloudflare', 'Cloudflare Zero Trust': 'cloudflare', Docker: 'docker',
  Kubernetes: 'kubernetes', FluxCD: 'flux', Flux: 'flux', 'GitHub Actions': 'github-actions', Helm: 'helm', Grafana: 'grafana',
  Prometheus: 'prometheus', Linux: 'linux-tux', Synology: 'synology', Ollama: 'ollama', Claude: 'claude', 'Argo Workflows': 'argo',
  Fastify: 'fastify', Postman: 'postman', Go: 'go', Rust: 'rust', SonarScanner: 'sonarqube', 'Burp Suite': 'burpsuite',
  OpenShift: 'openshift', Bash: 'gnubash', 'Node.js': 'nodejs', Nginx: 'nginx', NGINX: 'nginx', EVM: 'ethereum', Ethereum: 'ethereum',
  'AWS Nitro Enclaves': 'aws', AWS: 'aws', Azure: 'azure',
};

export function toolIconId(name: string): string | undefined { return files[name]; }
