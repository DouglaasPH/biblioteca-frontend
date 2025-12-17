const API_URL = "http://localhost:3001/authors";

export async function getAuthors() {
  const res = await fetch(API_URL, {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) {
    throw {
      status: res.status,
      message: "Erro ao buscar autores",
    };
  }

  return res.json();
}

export async function getAuthorById(id: number | string) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) {
    throw {
      status: res.status,
      message: "Erro ao buscar autor",
    };
  }

  return res.json();
}

export async function createAuthor(data: {
  name: string;
  nationality: string;
}) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw {
      status: res.status,
      message: "Erro ao criar autor",
    };
  }

  return res.json();
}

export async function updateAuthor(
  id: number | string,
  data: {
    name: string;
    nationality: string;
  }
) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw {
      status: res.status,
      message: "Erro ao atualizar autor",
    };
  }

  return res.json();
}

export async function deleteAuthor(id: number | string) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw {
      status: res.status,
      message: "Erro ao deletar autor",
    };
  }

  return true;
}
