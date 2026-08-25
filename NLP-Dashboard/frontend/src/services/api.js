const API_BASE =
  import.meta.env.VITE_API_URL || 'http://localhost:8000';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, options);

  const responseText = await response.text();

  if (!response.ok) {
    let errorMessage = `Request failed with status ${response.status}`;

    if (responseText) {
      try {
        const errorData = JSON.parse(responseText);
        errorMessage =
          errorData.detail ||
          errorData.message ||
          errorMessage;
      } catch {
        errorMessage = responseText;
      }
    }

    throw new Error(errorMessage);
  }

  if (!responseText) {
    throw new Error(
      `Empty response from server for ${endpoint}`
    );
  }

  try {
    return JSON.parse(responseText);
  } catch {
    throw new Error(
      `Invalid JSON response from ${endpoint}: ${responseText.substring(0, 200)}`
    );
  }
}

export async function analyzeText(text) {
  return request('/api/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });
}

export async function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  return request('/api/upload', {
    method: 'POST',
    body: formData,
  });
}

export async function checkHealth() {
  return request('/api/health');
}

export async function getEntities(text) {
  return request('/api/entities', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });
}

export async function getPOS(text) {
  return request('/api/pos', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });
}

export async function getPOSDistribution(text) {
  return request('/api/pos-distribution', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });
}

export async function getLemmatization(text) {
  return request('/api/lemmatization', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });
}

export async function getStemming(text) {
  return request('/api/stemming', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });
}

export async function getMorphology(text) {
  return request('/api/morphology', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });
}

export async function getDependencies(text) {
  return request('/api/dependencies', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });
}