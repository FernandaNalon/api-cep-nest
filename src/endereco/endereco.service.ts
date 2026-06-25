import {
  BadRequestException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';

import { HttpService } from '@nestjs/axios';

// O HttpService retorna Observable.
// O lastValueFrom transforma esse Observable em Promise,
// permitindo usar async/await.
import { lastValueFrom } from 'rxjs';

@Injectable()
export class EnderecoService {
  constructor(private readonly httpService: HttpService) {}

  async buscarEnderecoPorCep(cep: string) {
    // Remove tudo que não for número.
    // Exemplo: 01001-000 vira 01001000.
    const cepLimpo = cep.replace(/\D/g, ''); // expressão regular

    // Validação simples: CEP precisa ter 8 números.
    if (cepLimpo.length !== 8) {
      throw new BadRequestException('O CEP deve conter exatamente 8 números.');
    }

    try {
      // Montamos a URL da API externa.
      const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;

      // Fazemos a requisição para a API externa usando o HttpService.
      const resposta = await lastValueFrom(this.httpService.get(url));

      // O ViaCEP retorna { erro: true } quando o CEP não existe.
      if (resposta.data.erro) {
        throw new NotFoundException('CEP não encontrado.');
      }

      // Retornamos apenas os dados que queremos mostrar no front.
      return {
        cep: resposta.data.cep,
        rua: resposta.data.logradouro,
        bairro: resposta.data.bairro,
        cidade: resposta.data.localidade,
        estado: resposta.data.uf,
      };
    } catch (erro) {
      // Se o erro já for um erro tratado por nós,
      // apenas devolvemos ele novamente.
      if (
        erro instanceof BadRequestException ||
        erro instanceof NotFoundException
      ) {
        throw erro;
      }

      // Qualquer outro erro pode ser falha de internet,
      // API fora do ar ou problema de comunicação.
      throw new ServiceUnavailableException(
        'Não foi possível consultar o serviço de CEP no momento.',
      );
    }
  }
}