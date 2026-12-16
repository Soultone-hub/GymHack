import React, { useState } from 'react';
import {
  Dumbbell, Mail, Lock, AlertCircle, CheckCircle,
  ArrowRight, Loader2, Film, FolderPlus, Eye, EyeOff, ArrowLeft,
} from 'lucide-react';
import { DumbbellArt } from './DumbbellArt';

interface AuthActions {
  onSignInWithGoogle: () => void;
  onSignInWithEmail: (email: string, pass: string) => Promise<void>;
  onSignUpWithEmail: (email: string, pass: string) => Promise<{ needsConfirmation: boolean }>;
  onResetPassword: (email: string) => Promise<void>;
  isLoading?: boolean;
}

export function AuthScreen(props: AuthActions | { preview: true }) {
  const preview = 'preview' in props;
  const isLoading = !preview && props.isLoading;
  const [mode, setMode]                 = useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail]               = useState('');
  const [password, setPassword]         = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg]         = useState<string | null>(null);
  const [successMsg, setSuccessMsg]     = useState<string | null>(null);

  const [showPassword, setShowPassword] = useState(false);

  const switchMode = (m: 'login' | 'signup' | 'forgot') => {
    setShowPassword(false); setMode(m); setErrorMsg(null); setSuccessMsg(null);
  };

  const formatAuthError = (err: unknown): string => {
    let rawMsg = '';
    if (typeof err === 'string') {
      rawMsg = err;
    } else if (err && typeof err === 'object') {
      if ('message' in err && typeof (err as { message: unknown }).message === 'string') {
        rawMsg = (err as { message: string }).message;
      } else if ('error_description' in err && typeof (err as { error_description: unknown }).error_description === 'string') {
        rawMsg = (err as { error_description: string }).error_description;
      } else {
        try {
          const str = JSON.stringify(err);
          rawMsg = str !== '{}' ? str : '';
        } catch {
          rawMsg = '';
        }
      }
    }

    const msg = rawMsg.toLowerCase();

    if (!msg || msg === '{}' || msg === 'null' || msg === 'undefined') {
      return 'Une erreur est survenue lors de l\'authentification. Veuillez vérifier vos identifiants ou réessayer.';
    }
    if (msg.includes('invalid login credentials') || msg.includes('invalid_credentials')) {
      return 'Email ou mot de passe incorrect.';
    }
    if (msg.includes('email not confirmed')) {
      return 'Vous devez d\'abord confirmer votre email. Vérifiez votre boîte mail (y compris les spams).';
    }
    if (msg.includes('at least 6 characters') || msg.includes('password should be') || msg.includes('weak_password')) {
      return 'Le mot de passe doit faire au moins 6 caractères.';
    }
    if (msg.includes('rate limit') || msg.includes('too many requests') || msg.includes('over_email_send_rate_limit')) {
      return 'Trop de tentatives en peu de temps. Réessayez dans une minute.';
    }
    if (msg.includes('valid email') || msg.includes('invalid email') || msg.includes('unable to validate')) {
      return 'Adresse email invalide.';
    }
    if (msg.includes('request_timeout') || msg.includes('timeout')) {
      return 'Le serveur prend du temps à répondre. Vérifiez votre connexion internet ou réessayez.';
    }
    if (msg.includes('signup_disabled')) {
      return 'L\'inscription par email est désactivée. Utilisez "Continuer avec Google".';
    }

    return rawMsg;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (preview || !email) return;
    setErrorMsg(null); setSuccessMsg(null); setIsSubmitting(true);
    try {
      if (mode === 'login') {
        if (!password) return;
        await props.onSignInWithEmail(email, password);
      } else if (mode === 'signup') {
        if (!password) return;
        const result = await props.onSignUpWithEmail(email, password);
        if (result.needsConfirmation) {
          setSuccessMsg('Si cette adresse n\'est pas déjà inscrite, un email de confirmation vous a été envoyé. Vérifiez votre boîte mail (et les spams).');
        }
      } else {
        await props.onResetPassword(email);
        setSuccessMsg('Si un compte existe avec cet email, un lien de réinitialisation a été envoyé. Vérifiez votre boîte mail (et les spams).');
      }
    } catch (err: unknown) {
      setErrorMsg(formatAuthError(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth min-h-dvh grid place-items-center px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="grid gap-5 md:grid-cols-2 md:items-center md:gap-12 lg:gap-24 max-w-[970px] w-full">
        <section className="auth-brand flex flex-col items-center text-center">
          <h1 className="wordmark text-6xl md:text-[clamp(4.5rem,8vw,6.25rem)]">
            GymHack
            <svg aria-hidden="true" viewBox="0 0 40 50" className="absolute -right-[.39em] top-[.08em] w-[.36em]" fill="currentColor">
              <path d="m3 22 7-22 6 2-9 21zm7 7L31 8l5 6-24 18zm4 8 24-5 1 6-25 2z" />
            </svg>
          </h1>
          <DumbbellArt className="w-[min(65vw,25dvh)] md:w-full md:my-4" />
          <ul className="flex justify-center gap-2 lg:gap-3 flex-wrap max-[380px]:hidden [@media(max-height:700px)]:max-md:hidden">
            {[
              { icon: Dumbbell, label: '1 324 exercices' },
              { icon: Film, label: 'GIFs animés' },
              { icon: FolderPlus, label: 'Séances' },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="bg-white border-2 rounded-lg px-2 py-1.5 nb-shadow-sm font-bold text-[11px] lg:text-xs inline-flex items-center gap-1.5">
                <Icon size={15} strokeWidth={2.4} /> {label}
              </li>
            ))}
          </ul>
        </section>

        <section className="w-full max-w-[440px] mx-auto border-[2.5px] border-black rounded-3xl bg-white nb-shadow-lg p-5 sm:p-8">
          {mode === 'forgot' ? (
            <div className="mb-6">
              <button onClick={() => switchMode('login')} className="flex items-center gap-2 font-bold text-sm hover:underline">
                <ArrowLeft size={18} /> Retour à la connexion
              </button>
              <h2 className="font-display text-3xl mt-5 mb-2">Mot de passe oublié ?</h2>
              <p className="text-sm text-zinc-600">Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 bg-zinc-100 border-2 rounded-2xl p-1 mb-6">
                {(['login', 'signup'] as const).map(m => (
                  <button
                    key={m}
                    onClick={() => switchMode(m)}
                    aria-pressed={mode === m}
                    className="py-2.5 rounded-xl text-[15px] font-bold text-zinc-600 hover:text-black aria-pressed:bg-black aria-pressed:text-white transition-colors"
                  >
                    {m === 'login' ? 'Connexion' : 'Inscription'}
                  </button>
                ))}
              </div>
              <button id="btn-google-signin" onClick={preview ? undefined : props.onSignInWithGoogle} disabled={preview || isLoading || isSubmitting}
                className="btn w-full gap-3 min-h-12 text-[15px] disabled:opacity-60">
                <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                </svg>
                Continuer avec Google
              </button>

              <div className="my-5 flex items-center gap-4">
                <div className="flex-1 border-t border-zinc-300" />
                <span className="eyebrow">ou par e-mail</span>
                <div className="flex-1 border-t border-zinc-300" />
              </div>
            </>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-bold mb-1.5">Adresse e-mail</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-[18px] text-zinc-600" />
                <input id="email" readOnly={preview} type="email" autoComplete="email" required value={email}
                  onChange={e => setEmail(e.target.value)} placeholder="vous@exemple.com"
                  className="field pl-11" />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="password" className="text-sm font-bold">Mot de passe</label>
                  {mode === 'login' && (
                    <button type="button" onClick={() => switchMode('forgot')}
                      className="text-xs font-semibold underline underline-offset-2 hover:decoration-2">
                      Mot de passe oublié ?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 size-[18px] text-zinc-600" />
                  <input id="password" readOnly={preview} type={showPassword ? 'text' : 'password'} required minLength={6}
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    value={password} onChange={e => setPassword(e.target.value)}
                    placeholder={mode === 'login' ? '••••••••' : '6 caractères minimum'}
                    className="field px-11" />
                  <button type="button" onClick={() => setShowPassword(v => !v)}
                    aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                    className="absolute right-1 top-1/2 -translate-y-1/2 size-11 grid place-items-center text-zinc-600 hover:text-black">
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>
            )}

            {errorMsg && (
              <div role="alert" className="p-3 rounded-xl border-2 border-black bg-red-50 flex items-start gap-2 text-sm">
                <AlertCircle className="size-4 shrink-0 mt-0.5" />
                <p>{errorMsg}</p>
              </div>
            )}
            {successMsg && (
              <div role="status" className="p-3 rounded-xl border-2 border-black bg-green-50 flex items-start gap-2 text-sm">
                <CheckCircle className="size-4 shrink-0 mt-0.5" />
                <p>{successMsg}</p>
              </div>
            )}
            <button type="submit" disabled={preview || isSubmitting || isLoading}
              className="btn primary w-full text-base min-h-[52px] mt-2 disabled:opacity-60">
              {isSubmitting ? (
                <><Loader2 className="size-5 animate-spin" /> Traitement…</>
              ) : (
                <>{mode === 'login' ? 'Se connecter' : mode === 'signup' ? 'Créer mon compte' : 'Envoyer le lien'} <ArrowRight size={20} strokeWidth={2.5} /></>
              )}
            </button>
          </form>
          {preview && (
            <p role="status" className="text-center mt-5 text-sm text-zinc-600">
              Aperçu en lecture seule. Configurez Supabase pour activer la connexion.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
