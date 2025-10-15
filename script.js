const input = document.getElementById('urlInput');
const resultDiv = document.getElementById('result');

// Validate URL syntax
const isValidURL = (string) => {
  try {
    const url = new URL(string);
    return (url.protocol === 'http:' || url.protocol === 'https:') && !!url.hostname;
  } catch {
    return false;
  }
};

// Mock server simulating existence, file/folder, network errors
const mockServerCheck = async (url) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.1) {
        reject(new Error('Network error occurred'));
        return;
      }

      const exists = url.startsWith('http://') || url.startsWith('https://');

      const path = url.split('/').pop();
      let type;
      if (url.endsWith('/') || !path || !path.includes('.')) {
        type = 'folder';
      } else {
        type = 'file';
      }

      resolve({ exists, type });
    }, 500);
  });
};

// Throttle function
const throttle = (func, delay) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
};

// Check URL and update UI
const checkURL = async () => {
  const url = input.value.trim();
  if (!url) {
    resultDiv.textContent = '';
    resultDiv.className = 'result';
    return;
  }

  if (!isValidURL(url)) {
    resultDiv.textContent = 'Invalid URL format';
    resultDiv.className = 'result error';
    return;
  }

  resultDiv.textContent = 'Checking...';
  resultDiv.className = 'result';

  try {
    const response = await mockServerCheck(url);

    if (!response.exists) {
      resultDiv.textContent = 'URL does not exist';
      resultDiv.className = 'result error';
    } else {
      resultDiv.textContent = `URL exists and is a ${response.type}`;
      resultDiv.className = `result ${response.type}`;
    }
  } catch (err) {
    resultDiv.textContent = err.message;
    resultDiv.className = 'result error';
  }
};

const throttledCheckURL = throttle(checkURL, 1000);
input.addEventListener('input', throttledCheckURL);
