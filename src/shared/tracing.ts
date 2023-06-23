import tracer from 'dd-trace';

tracer.init({
  logInjection: true,
  runtimeMetrics: true,
  tags: {
    'git.commit.sha': process.env.RENDER_GIT_COMMIT,
    'git.repository_url': `github.com/${process.env.RENDER_GIT_REPO_SLUG}`,
  },
});

export default tracer;
