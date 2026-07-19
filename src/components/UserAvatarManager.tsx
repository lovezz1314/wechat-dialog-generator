import { useState, useRef } from 'react';
import { Users, Upload, X, UserCheck } from 'lucide-react';
import { getDefaultAvatar } from '@/lib/parser';
import { avatarPresets } from '@/lib/presets';
import type { ChatUser } from '@/types';

interface UserAvatarManagerProps {
  users: ChatUser[];
  selfId: number | null;
  onUpdateAvatar: (userId: number, avatar: string) => void;
  onRemoveAvatar: (userId: number) => void;
  onSetSelf: (userId: number) => void;
}

function AvatarCard({ user, index, isSelf, onUpdateAvatar, onRemoveAvatar, onSetSelf }: {
  user: ChatUser;
  index: number;
  isSelf: boolean;
  onUpdateAvatar: (userId: number, avatar: string) => void;
  onRemoveAvatar: (userId: number) => void;
  onSetSelf: (userId: number) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [showPresets, setShowPresets] = useState(false);
  const avatarSrc = user.avatar || getDefaultAvatar(index);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      onUpdateAvatar(user.id, ev.target?.result as string);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSelectPreset = (avatarUrl: string) => {
    onUpdateAvatar(user.id, avatarUrl);
    setShowPresets(false);
  };

  return (
    <div className="avatar-card">
      <div className="avatar-img-wrap">
        <img src={avatarSrc} alt={user.name} />
        <div className="avatar-overlay" onClick={() => fileRef.current?.click()}>
          <Upload size={20} color="#fff" />
        </div>
        {user.avatar && (
          <button className="avatar-remove" onClick={() => onRemoveAvatar(user.id)}>
            <X size={12} />
          </button>
        )}
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleUpload} />
      </div>
      <span className="avatar-name">{user.name}</span>
      {isSelf
        ? <span className="avatar-tag">自己</span>
        : <button className="avatar-set-self" onClick={() => onSetSelf(user.id)}><UserCheck size={12} /> 设为自己</button>
      }
      <button className="avatar-preset-btn" onClick={() => setShowPresets(!showPresets)}>
        {showPresets ? '收起预设' : '选择预设头像'}
      </button>
      {showPresets && (
        <div className="avatar-presets">
          <div className="preset-group">
            <span className="preset-label">男生头像</span>
            <div className="preset-list">
              {avatarPresets.男.map((url, i) => (
                <img key={i} src={url} alt="" className="preset-thumb" onClick={() => handleSelectPreset(url)} />
              ))}
            </div>
          </div>
          <div className="preset-group">
            <span className="preset-label">女生头像</span>
            <div className="preset-list">
              {avatarPresets.女.map((url, i) => (
                <img key={i} src={url} alt="" className="preset-thumb" onClick={() => handleSelectPreset(url)} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function UserAvatarManager({ users, selfId, onUpdateAvatar, onRemoveAvatar, onSetSelf }: UserAvatarManagerProps) {
  if (users.length === 0) return null;

  return (
    <div className="s-card">
      <div className="s-card-header">
        <h2><Users size={20} /> 用户头像管理</h2>
        <span className="s-card-badge">{users.length} 个用户</span>
      </div>
      <div className="s-card-body">
        <p style={{ fontSize: 12, color: '#9ca3af', marginBottom: 14 }}>鼠标悬停头像可上传自定义图片</p>
        <div className="avatar-grid">
          {users.map((user, index) => (
            <AvatarCard
              key={user.id}
              user={user}
              index={index}
              isSelf={user.id === selfId}
              onUpdateAvatar={onUpdateAvatar}
              onRemoveAvatar={onRemoveAvatar}
              onSetSelf={onSetSelf}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
