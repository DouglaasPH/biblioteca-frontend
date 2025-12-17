const API_URL = "http://localhost:3001/books";

export async function getBooks() {
  const res = await fetch(API_URL, {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) {
    throw {
      status: res.status,
      message: "Erro ao buscar livros",
    };
  }

  return res.json();
}

export async function getBookById(id: number | string) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) {
    throw {
      status: res.status,
      message: "Erro ao buscar livro",
    };
  }

  return res.json();
}

export async function createBook(data: {
  title: string;
  author_id: number;
  year: string;
  category: string;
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
      message: "Erro ao criar livro",
    };
  }

  return res.json();
}

export async function updateBook(
  id: number | string,
  data: {
    title: string;
    author_id: number;
    year: string;
    category: string;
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
      message: "Erro ao atualizar livro",
    };
  }

  return res.json();
}

export async function deleteBook(id: number | string) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw {
      status: res.status,
      message: "Erro ao deletar livro",
    };
  }

  return true;
}
