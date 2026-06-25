// src/endereco/endereco.controller.ts

import { Controller, Get, Param } from '@nestjs/common';
import { EnderecoService } from './endereco.service';

// Todas as rotas deste controller começarão com /endereco
@Controller('endereco')
export class EnderecoController {
  constructor(private readonly enderecoService: EnderecoService) {}

  // Essa rota será acessada assim:
  // GET http://localhost:3000/endereco/01001000
  @Get(':cep')
  buscarEndereco(@Param('cep') cep: string) {
    // O controller recebe o CEP da URL
    // e repassa para o service fazer a lógica.
    return this.enderecoService.buscarEnderecoPorCep(cep);
  }
}