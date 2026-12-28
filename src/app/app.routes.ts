import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { Cadastro } from './pages/cadastro/cadastro';
import { RecuperarSenha } from './pages/recuperar-senha/recuperar-senha';
import { NovaSenha } from './pages/nova-senha/nova-senha';

import { RedePublica } from './pages/rede-publica/rede-publica';
import { RedePrivada } from './pages/rede-privada/rede-privada';
import { Especialidades } from './pages/especialidades/especialidades';

import { Aplv } from './pages/aplv/aplv';
import { Vacina } from './pages/vacina/vacina';
import { RotuloSeguro } from './pages/rotulo-seguro/rotulo-seguro';
import { ContaminacaoCruzada } from './pages/contaminacao-cruzada/contaminacao-cruzada';

import { authGuard } from './auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Conecta APLV'
  },
  {
    path: 'login',
    component: Login,
    title: 'Entrar — Conecta APLV'
  },
  {
    path: 'cadastro',
    component: Cadastro,
    title: 'Criar conta — Conecta APLV'
  },
  {
    path: 'recuperar-senha',
    component: RecuperarSenha,
    title: 'Recuperar senha — Conecta APLV'
  },
  {
    path: 'nova-senha',
    component: NovaSenha,
    title: 'Nova senha — Conecta APLV'
  },
  {
    path: 'rede-publica',
    component: RedePublica,
    canActivate: [authGuard],
    title: 'Rede Pública — Conecta APLV'
  },
  {
    path: 'rede-privada',
    component: RedePrivada,
    canActivate: [authGuard],
    title: 'Rede Privada — Conecta APLV'
  },
  {
    path: 'especialidades',
    component: Especialidades,
    canActivate: [authGuard],
    title: 'Especialidades Médicas — Conecta APLV'
  },
  {
    path: 'aplv',
    component: Aplv,
    canActivate: [authGuard],
    title: 'O que é APLV — Conecta APLV'
  },
  {
    path: 'vacina',
    component: Vacina,
    canActivate: [authGuard],
    title: 'Vacinação — Conecta APLV'
  },
  {
    path: 'rotulo-seguro',
    component: RotuloSeguro,
    canActivate: [authGuard],
    title: 'Rótulo Seguro — Conecta APLV'
  },
  {
    path: 'contaminacao-cruzada',
    component: ContaminacaoCruzada,
    canActivate: [authGuard],
    title: 'Contaminação Cruzada — Conecta APLV'
  },
  {
    path: '**',
    redirectTo: ''
  }
];