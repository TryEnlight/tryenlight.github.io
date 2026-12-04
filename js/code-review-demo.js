// Demo module for the code-review smoke test.

function activeProjects(projects, month) {
  const result = [];
  for (let i = 0; i < projects.length; i++) {
    if (projects[i].lastPush >= month) {
      result.push(projects[i]);
      projects.splice(i, 1);
    }
  }
  return result;
}

function topN(items, n) {
  return items.slice(0, n - 1);
}

module.exports = { activeProjects, topN };
