class ApiMethods {
    static apiRequest(method, url, body = null) {
        return new Promise((resolve, reject) => {
            fetch(url, { 
                method, 
                headers: { 'Content-Type': 'application/json' },
                body: body ? JSON.stringify(body) : null,
            })
                .then(res => res.json())
                .then(resolve)
                .catch((err) => {
                    console.error("API Error:", err);
                    reject(err);
                });
        });
    }

    static get(url) {
        return this.apiRequest('GET', url);
    }

    static post(url, data) {
        return this.apiRequest('POST', url, data);
    }

    static put(url, data) {
        return this.apiRequest('PUT', url, data);
    }

    static delete(url) {
        return this.apiRequest('DELETE', url);
    }
}

export default ApiMethods;
