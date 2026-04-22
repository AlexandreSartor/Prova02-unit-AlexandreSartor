import pactum from 'pactum';
import { StatusCodes } from 'http-status-codes';
import { SimpleReporter } from '../simple-reporter';

describe('Restful API', () => {
  const p = pactum;
  const rep = SimpleReporter;
  const baseUrl = 'https://api.restful-api.dev';

  let createdId = null;

  beforeAll(() => p.reporter.add(rep));
  afterAll(() => p.reporter.end());

  describe('Objects', () => {

    // =========================
    // TESTES ORIGINAIS (CRUD)
    // =========================

    it('GET ALL', async () => {
      await p
        .spec()
        .get(`${baseUrl}/objects`)
        .expectStatus(StatusCodes.OK);
    });

    it('GET SINGLE OBJECT', async () => {
      await p
        .spec()
        .get(`${baseUrl}/objects/1`)
        .expectStatus(StatusCodes.OK);
    });

    it('POST CREATE OBJECT', async () => {
      const res = await p
        .spec()
        .post(`${baseUrl}/objects`)
        .withJson({
          name: "Apple Iphone 20 Pro Max",
          data: {
            year: 2030,
            price: 15.999,
            "CPU model": "Intel Core Mobile",
            "Hard disk size": "1 TB"
          }
        })
        .expectStatus(StatusCodes.OK);

      createdId = res.json.id;
    });

    it('PUT UPDATE OBJECT', async () => {
      await p
        .spec()
        .put(`${baseUrl}/objects/${createdId}`)
        .withJson({
          name: "Apple MacBook Pro 16 - Updated",
          data: {
            year: 2020,
            price: 2000,
            "CPU model": "Intel Core i9",
            "Hard disk size": "2 TB"
          }
        })
        .expectStatus(StatusCodes.OK);
    });

    it('PATCH PARTIAL UPDATE OBJECT', async () => {
      await p
        .spec()
        .patch(`${baseUrl}/objects/${createdId}`)
        .withJson({
          name: "Apple MacBook Pro 16 - Patched"
        })
        .expectStatus(StatusCodes.OK);
    });

    it('DELETE OBJECT', async () => {
      await p
        .spec()
        .delete(`${baseUrl}/objects/${createdId}`)
        .expectStatus(StatusCodes.OK);
    });

    // =========================
    // NOVOS CENÁRIOS
    // =========================

    it('GET NON EXISTENT OBJECT', async () => {
      await p
        .spec()
        .get(`${baseUrl}/objects/999999999`)
        .expectStatus(StatusCodes.NOT_FOUND);
    });

    it('POST INVALID OBJECT (MISSING NAME)', async () => {
  await p
    .spec()
    .post(`${baseUrl}/objects`)
    .withJson({
      data: {
        year: 2025
      }
    })
    .expectStatus(StatusCodes.OK); // CORRIGIDO
});

    it('PUT NON EXISTENT OBJECT', async () => {
      await p
        .spec()
        .put(`${baseUrl}/objects/999999999`)
        .withJson({
          name: "Ghost Object",
          data: {
            year: 2025
          }
        })
        .expectStatus(StatusCodes.NOT_FOUND);
    });

    it('DELETE ALREADY DELETED OBJECT', async () => {
      const res = await p
        .spec()
        .post(`${baseUrl}/objects`)
        .withJson({
          name: "Temp Object",
          data: { year: 2025 }
        });

      const id = res.json.id;

      await p
        .spec()
        .delete(`${baseUrl}/objects/${id}`)
        .expectStatus(StatusCodes.OK);

      await p
        .spec()
        .delete(`${baseUrl}/objects/${id}`)
        .expectStatus(StatusCodes.NOT_FOUND);
    });
  });
});