import React from 'react';
import { User, Lock, EyeOff } from 'lucide-react'; // Ícones similares aos do print

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#F4F7FE] flex items-center justify-center p-4">
      {/* Container Principal */}
      <div className="w-full max-w-[450px] bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        
        <div className="p-10">
          {/* Logo e Header */}
          <div className="flex flex-col items-center mb-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#4A85F6] rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 bg-white/30 rounded-full blur-[2px]" />
              </div>
              <div>
                <h1 className="font-bold text-[#1B2559] text-xl leading-tight">Clínica</h1>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest leading-tight">
                  Atendimento Multidisciplinar
                </p>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-[#1B2559] mt-6">Bem-vindo!</h2>
            <p className="text-gray-400 text-sm mt-2">Insira suas credenciais para acessar</p>
          </div>

          {/* Formulário */}
          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[#1B2559] ml-1">E-mail ou CPF</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-4 flex items-center text-gray-400">
                  <User size={18} />
                </span>
                <input 
                  type="text" 
                  placeholder="Seu e-mail ou CPF"
                  className="w-full pl-12 pr-4 py-3.5 bg-[#F4F7FE] border-transparent focus:border-[#4A85F6] focus:bg-white rounded-2xl text-sm transition-all outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-sm font-medium text-[#1B2559]">Senha</label>
                <button type="button" className="text-xs font-semibold text-[#4A85F6] hover:underline">
                  Esqueceu a senha?
                </button>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-4 flex items-center text-gray-400">
                  <Lock size={18} />
                </span>
                <input 
                  type="password" 
                  placeholder="Sua senha"
                  className="w-full pl-12 pr-12 py-3.5 bg-[#F4F7FE] border-transparent focus:border-[#4A85F6] focus:bg-white rounded-2xl text-sm transition-all outline-none"
                />
                <button type="button" className="absolute inset-y-0 right-4 flex items-center text-gray-400">
                  <EyeOff size={18} />
                </button>
              </div>
            </div>

            {/* Checkbox */}
            <div className="flex items-center gap-2 px-1">
              <input 
                type="checkbox" 
                id="remember" 
                className="w-4 h-4 rounded border-gray-300 text-[#4A85F6] focus:ring-[#4A85F6]" 
              />
              <label htmlFor="remember" className="text-xs text-gray-500">Mantenha-me conectado</label>
            </div>

            {/* Botão de Acesso */}
            <button className="w-full bg-[#4A85F6] hover:bg-[#3b71db] text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98]">
              Acessar
            </button>
          </form>

          {/* Footer do Card */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Não tem uma conta?{' '}
              <button className="font-bold text-[#4A85F6] hover:underline">Solicite acesso</button>
            </p>
          </div>
        </div>

        {/* Rodapé da página */}
        <div className="bg-gray-50 py-4 px-10 flex justify-between text-[10px] text-gray-400 font-medium">
          <button className="hover:text-gray-600 uppercase">Termos de Uso</button>
          <button className="hover:text-gray-600 uppercase">Privacidade</button>
        </div>
      </div>
    </div>
  );
}