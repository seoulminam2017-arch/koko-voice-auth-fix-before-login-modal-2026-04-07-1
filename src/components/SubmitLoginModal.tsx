import React from 'react';

interface SubmitLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

export default function SubmitLoginModal({
  isOpen,
  onClose,
  onLogin,
}: SubmitLoginModalProps) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.72)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999,
        padding: '24px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '360px',
          borderRadius: '28px',
          background:
            'linear-gradient(180deg, rgba(18,18,28,0.96) 0%, rgba(24,24,38,0.96) 100%)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 18px 48px rgba(0,0,0,0.38)',
          padding: '24px 20px 18px',
          color: '#ffffff',
          position: 'relative',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            width: '36px',
            height: '36px',
            borderRadius: '999px',
            border: '1px solid rgba(255,255,255,0.14)',
            background: 'rgba(255,255,255,0.04)',
            color: '#fff',
            fontSize: '22px',
            lineHeight: 1,
            cursor: 'pointer',
          }}
        >
          ×
        </button>

        <div
          style={{
            fontSize: '18px',
            fontWeight: 800,
            textAlign: 'center',
            marginTop: '10px',
            marginBottom: '14px',
            letterSpacing: '-0.02em',
          }}
        >
          Please Log In
        </div>

        <div
          style={{
            fontSize: '14px',
            lineHeight: 1.7,
            color: 'rgba(255,255,255,0.76)',
            textAlign: 'center',
            marginBottom: '22px',
          }}
        >
          로그인 후 오디션을 업로드할 수 있습니다.
          <br />
          계속하려면 로그인 해주세요.
        </div>

        <button
          onClick={onLogin}
          style={{
            width: '100%',
            height: '52px',
            borderRadius: '18px',
            border: 'none',
            background: '#ff2b54',
            color: '#ffffff',
            fontSize: '18px',
            fontWeight: 800,
            cursor: 'pointer',
            boxShadow: '0 10px 24px rgba(255, 43, 84, 0.35)',
            marginBottom: '12px',
          }}
        >
          Log In
        </button>

        <button
          onClick={onClose}
          style={{
            width: '100%',
            height: '50px',
            borderRadius: '18px',
            border: '1px solid rgba(255,255,255,0.12)',
            background: 'rgba(255,255,255,0.04)',
            color: '#ffffff',
            fontSize: '17px',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
