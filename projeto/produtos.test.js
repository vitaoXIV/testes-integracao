const request = require("supertest");
const app = require("./app");

describe("Teste de integração - /produtos", () => {
  it("deve retornar a lista de produtos", async () => {
    // A requisição HTTP simulada engloba: rota -> função de listagem -> JSON final
    const response = await request(app).get("/produtos");

    // Verifica se retorna status 200
    expect(response.status).toBe(200);
    // Verifica se retorna mais de 0 produtos
    expect(response.body.length).toBeGreaterThan(0);
    // Verifica se retorna nome
    expect(response.body[0]).toHaveProperty("nome");
  });
});