
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Mensagem {
  role: 'user' | 'assistant';
  content: string;
}

@Component({
  selector: 'app-assistente-ia',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <button
      class="botao-assistente"
      type="button"
      (click)="aberto = !aberto"
      [attr.aria-expanded]="aberto"
      aria-label="Abrir assistente virtual">
      <span>💬</span>
      <span>Assistente APLV</span>
    </button>

    <section
      class="janela-chat"
      *ngIf="aberto"
      aria-label="Conversa com o assistente Conecta APLV">

      <header class="chat-header">
        <div>
          <strong>Assistente Conecta APLV</strong>
          <small>Informação e acolhimento para sua família</small>
        </div>
        <button
          type="button"
          class="fechar"
          (click)="aberto = false"
          aria-label="Fechar conversa">×</button>
      </header>

      <div class="chat-mensagens">
        <div class="mensagem assistente">
          Olá! 💙 Sou o assistente virtual do Conecta APLV.
          Como posso ajudar você hoje?
        </div>

        <div
          *ngFor="let mensagem of mensagens"
          class="mensagem"
          [class.usuario]="mensagem.role === 'user'"
          [class.assistente]="mensagem.role === 'assistant'">
          {{ mensagem.content }}
        </div>

        <div class="mensagem assistente" *ngIf="carregando">
          Estou preparando sua resposta...
        </div>
      </div>

      <form class="chat-form" (ngSubmit)="enviarMensagem()">
        <input
          type="text"
          name="pergunta"
          [(ngModel)]="pergunta"
          placeholder="Digite sua pergunta..."
          [disabled]="carregando"
          maxlength="1000"
          required />

        <button
          type="submit"
          [disabled]="carregando || !pergunta.trim()">
          Enviar
        </button>
      </form>

      <footer class="chat-aviso">
        Informações educativas. O assistente não substitui
        médicos ou nutricionistas.
      </footer>
    </section>
  `,
  styles: [`
    :host {
      font-family: Arial, sans-serif;
    }

    .botao-assistente {
      position: fixed;
      right: 24px;
      bottom: 24px;
      z-index: 1000;
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 14px 20px;
      border: none;
      border-radius: 30px;
      background: #1976d2;
      color: white;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 4px 14px #0003;
    }

    .botao-assistente span:first-child {
      font-size: 21px;
    }

    .janela-chat {
      position: fixed;
      right: 24px;
      bottom: 88px;
      z-index: 1001;
      display: flex;
      flex-direction: column;
      width: min(360px, calc(100vw - 32px));
      height: min(480px, calc(100vh - 120px));
      background: white;
      border-radius: 16px;
      box-shadow: 0 5px 25px #0003;
      overflow: hidden;
    }

    .chat-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 16px;
      background: #1976d2;
      color: white;
    }

    .chat-header strong,
    .chat-header small {
      display: block;
    }

    .chat-header small {
      margin-top: 5px;
      font-size: 11px;
    }

    .fechar {
      border: none;
      background: transparent;
      color: white;
      font-size: 27px;
      cursor: pointer;
    }

    .chat-mensagens {
      flex: 1;
      padding: 14px;
      overflow-y: auto;
      background: #f5f8fc;
    }

    .mensagem {
      max-width: 85%;
      margin-bottom: 12px;
      padding: 11px 13px;
      border-radius: 13px;
      font-size: 13px;
      line-height: 1.5;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    .assistente {
      margin-right: auto;
      background: #e4eef9;
      color: #263746;
    }

    .usuario {
      margin-left: auto;
      background: #1976d2;
      color: white;
    }

    .chat-form {
      display: flex;
      gap: 8px;
      padding: 12px;
      border-top: 1px solid #ddd;
    }

    .chat-form input {
      flex: 1;
      min-width: 0;
      padding: 11px;
      border: 1px solid #ccc;
      border-radius: 8px;
      outline-color: #1976d2;
    }

    .chat-form button {
      padding: 10px 13px;
      border: none;
      border-radius: 8px;
      background: #1976d2;
      color: white;
      cursor: pointer;
    }

    .chat-form button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .chat-aviso {
      padding: 9px;
      background: #fff8e8;
      color: #66552d;
      text-align: center;
      font-size: 10px;
    }

    @media (max-width: 480px) {
      .botao-assistente {
        right: 14px;
        bottom: 14px;
      }

      .janela-chat {
        right: 8px;
        bottom: 76px;
      }
    }
  `]
})
export class AssistenteIa {
  aberto = false;
  pergunta = '';
  carregando = false;
  mensagens: Mensagem[] = [];

  async enviarMensagem(): Promise<void> {
    const texto = this.pergunta.trim();

    if (!texto || this.carregando) {
      return;
    }

    this.mensagens.push({
      role: 'user',
      content: texto
    });

    this.pergunta = '';
    this.carregando = true;

    const historico = this.mensagens.slice(0, -1);

    try {
      const resposta = await fetch('http://localhost:3000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: texto,
          history: historico
        })
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(
          dados.error || 'Não foi possível obter uma resposta.'
        );
      }

      this.mensagens.push({
        role: 'assistant',
        content: dados.reply
      });

    } catch (erro) {
      this.mensagens.push({
        role: 'assistant',
        content: 'Não consegui conectar ao assistente neste momento. Tente novamente.'
      });

      console.error('Erro no assistente:', erro);

    } finally {
      this.carregando = false;
    }
  }
}
