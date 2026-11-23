(function () {
  let projectsRequest = null;
  const projectDetailRequests = new Map();

  const getBaseUrl = () => (window.DGApiConfig?.baseUrl || "").replace(/\/$/, "");

  const request = async (path) => {
    const response = await fetch(`${getBaseUrl()}${path}`);

    if (!response.ok) {
      throw new Error(`API error ${response.status} ${response.statusText}`);
    }

    return response.json();
  };

  // Respuesta de /projects guardada durante la sesión (configuración en loader-init.js).
  // Así, al volver a la home en los minutos siguientes no hace falta pedirla otra vez
  // y tampoco se muestra la pantalla de carga.
  const cache = window.DG_PROJECTS_CACHE || { key: "dg-projects-cache", ttl: 10 * 60 * 1000 };

  const readCachedProjects = () => {
    try {
      const cached = JSON.parse(sessionStorage.getItem(cache.key) || "null");
      return cached && Date.now() - cached.savedAt < cache.ttl ? cached.data : null;
    } catch {
      return null;
    }
  };

  const saveProjects = (data) => {
    try {
      sessionStorage.setItem(cache.key, JSON.stringify({ savedAt: Date.now(), data }));
    } catch {
      // sin espacio o sin sessionStorage: simplemente no se guarda
    }
  };

  window.DGProjectsService = {
    getProjects: () => {
      if (!projectsRequest) {
        const cached = readCachedProjects();
        projectsRequest = cached
          ? Promise.resolve(cached)
          : request("/projects").then((data) => {
              saveProjects(data);
              return data;
            });
      }

      return projectsRequest;
    },
    getProjectById: (projectId) => {
      const key = String(projectId);
      if (!projectDetailRequests.has(key)) {
        projectDetailRequests.set(key, request(`/projects/${encodeURIComponent(projectId)}`));
      }

      return projectDetailRequests.get(key);
    }
  };
})();
