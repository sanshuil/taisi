import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  CloudRain,
  Droplets,
  Flame,
  Gauge,
  Hand,
  Loader2,
  MousePointerClick,
  Orbit,
  Scissors,
  Sparkles,
  Wind,
} from 'lucide-react';

const OUTFIT_PRESETS = [
  { name: '夜色', tag: '经典黑丝', desc: '透肤哑光黑丝基础搭配' },
  { name: '黑丝通勤', tag: '通勤', desc: '经典深黑连裤袜与利落质感' },
  { name: 'JK 蓝白', tag: '学院', desc: '藏青双白杠小腿袜 + 蓝白条纹' },
  { name: '初雪', tag: '清甜', desc: '纯白细腻丝袜质感' },
  { name: '深海网纹', tag: '大胆', desc: '藏青网纹大腿袜 + 蕾丝' },
  { name: '酒红晚宴', tag: '复古', desc: '酒红高光泽丝袜搭配' },
  { name: '樱色湿身', tag: '玩水', desc: '樱粉色透肤湿润质感' },
  { name: '珠光黑', tag: '油亮', desc: '高光油亮黑丝质感' },
  { name: '薄荷糖', tag: '清甜', desc: '清新薄荷色调搭配' },
  { name: '渔网', tag: '网纹', desc: '经典渔网镂空纹理' },
];

const SCENE_LIST = [
  '影棚',
  '浴室',
  '夜雨街头',
  '泳池边',
  '卧室',
  '教室',
  '户外',
];

const CAMERA_VIEWS = [
  { id: 'home', label: '默认' },
  { id: 'front', label: '正面' },
  { id: 'side', label: '侧面' },
  { id: 'back', label: '背面' },
  { id: 'low', label: '仰拍' },
  { id: 'high', label: '俯拍' },
  { id: 'lowfront', label: '低正' },
  { id: 'close', label: '腿部特写' },
];

const POSE_LIST = [
  '自然',
  '交叉',
  '半蹲',
  '翘二郎腿',
  '侧坐',
  'M 字开腿',
  '跪坐',
  '鸭子坐',
];

const HAND_TOOLS = [
  { index: 0, label: '清水', icon: Droplets },
  { index: 1, label: '吹风', icon: Wind },
  { index: 2, label: '亮油', icon: Flame },
  { index: 3, label: '手拉扯', icon: Hand },
];

export const Taisi3DLabView: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const [handIndex, setHandIndex] = useState(0);
  const [tearEnabled, setTearEnabled] = useState(false);
  const [tearDisabled, setTearDisabled] = useState(true);
  const [interactMode, setInteractMode] = useState<'water' | 'view'>('water');
  const [rain, setRain] = useState(false);
  const [slow, setSlow] = useState(false);
  const [activeOutfit, setActiveOutfit] = useState('夜色');
  const [activeScene, setActiveScene] = useState(0);
  const [activePose, setActivePose] = useState('自然');

  const send = useCallback((payload: Record<string, unknown>) => {
    iframeRef.current?.contentWindow?.postMessage(payload, '*');
  }, []);

  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      const msg = ev.data;
      if (!msg || msg.type !== 'taisi:state') return;
      if (msg.ready) setReady(true);
      if (typeof msg.handIndex === 'number') setHandIndex(msg.handIndex);
      if (typeof msg.tearEnabled === 'boolean') setTearEnabled(msg.tearEnabled);
      if (typeof msg.tearDisabled === 'boolean') setTearDisabled(msg.tearDisabled);
      if (typeof msg.rain === 'boolean') setRain(msg.rain);
      if (typeof msg.slow === 'boolean') setSlow(msg.slow);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const handleSelectHand = (idx: number) => {
    setHandIndex(idx);
    setInteractMode('water');
    send({ type: 'taisi:mode', mode: 'water' });
    send({ type: 'taisi:hand', index: idx });
  };

  return (
    <div className="flex-1 min-h-0 flex relative overflow-hidden bg-[#F4F1EA]">
      {/* Left Rail: Taisi Outfit Presets */}
      <aside className="hidden lg:flex w-60 xl:w-64 shrink-0 border-r border-[#E5E0D6] bg-[#FAF8F4] flex-col min-h-0">
        <div className="p-3 border-b border-[#E5E0D6]">
          <div className="text-xs font-extrabold text-[#1E2B4F] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#1A7F74]" />
            <span>泰丝 3D 穿搭预设</span>
          </div>
          <p className="text-[10.5px] text-[#7A746C] mt-0.5">
            原生 Three.js 实时织物与拉扯物理
          </p>
        </div>
        <div className="flex-1 overflow-y-auto studio-scroll p-3 space-y-2">
          {OUTFIT_PRESETS.map((item) => {
            const active = activeOutfit === item.name;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setActiveOutfit(item.name);
                  send({ type: 'taisi:clickText', container: 'materials', text: item.name });
                }}
                className={`w-full text-left p-2.5 rounded-xl border transition cursor-pointer ${
                  active
                    ? 'border-[#1A7F74] bg-[#E5F4F1]/70 shadow-xs'
                    : 'border-[#E5E0D6] bg-white hover:border-[#1A7F74]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold text-[#1E2B4F]">{item.name}</span>
                  <span className="text-[9.5px] font-semibold px-1.5 py-0.5 rounded bg-[#F3F0E8] text-[#5D5851]">
                    {item.tag}
                  </span>
                </div>
                <p className="text-[10px] text-[#7A746C] mt-1">{item.desc}</p>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Center Stage: Pure Three.js WebGL Viewport */}
      <main className="flex-1 min-w-0 min-h-0 relative flex flex-col bg-[#EFECE4]">
        <iframe
          ref={iframeRef}
          src="./lab/index.html?embed=1"
          title="泰丝 Three.js 3D 丝袜舞台"
          className="w-full h-full border-0 block"
        />

        {!ready && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-[#F3F0E8]/85 backdrop-blur-xs pointer-events-none">
            <Loader2 className="w-6 h-6 animate-spin text-[#1A7F74]" />
            <span className="text-xs font-bold text-[#1E2B4F]">正在初始化 Three.js 丝袜与物理引擎...</span>
          </div>
        )}

        {/* Bottom Mawari-style Floating Dock */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl bg-[#FAF8F4]/95 border border-[#DCD6C9] shadow-lg backdrop-blur-sm max-w-[95vw] overflow-x-auto no-scrollbar">
          {HAND_TOOLS.map(({ index, label, icon: Icon }) => {
            const active = interactMode === 'water' && handIndex === index;
            return (
              <button
                key={label}
                type="button"
                onClick={() => handleSelectHand(index)}
                className={`h-8 px-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#1A7F74] text-white shadow-xs'
                    : 'bg-white border border-[#E5E0D6] text-[#1E2B4F] hover:border-[#1A7F74]/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            );
          })}

          <button
            type="button"
            disabled={tearDisabled}
            onClick={() => send({ type: 'taisi:tear' })}
            title="选择「手拉扯」后可开启撕破开关"
            className={`h-8 px-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 transition whitespace-nowrap ${
              tearDisabled
                ? 'bg-[#EFECE4] text-[#9E978D] cursor-not-allowed'
                : tearEnabled
                ? 'bg-[#E85D2A] text-white shadow-xs cursor-pointer'
                : 'bg-white border border-[#E5E0D6] text-[#1E2B4F] hover:border-[#E85D2A]/50 cursor-pointer'
            }`}
          >
            <Scissors className="w-3.5 h-3.5" />
            <span>{tearEnabled ? '撕破:开' : '撕破:关'}</span>
          </button>

          <div className="w-px h-5 bg-[#E2DDD2] mx-0.5 shrink-0" />

          <button
            type="button"
            onClick={() => send({ type: 'taisi:action', id: 'bucketBtn' })}
            className="h-8 px-2.5 rounded-xl bg-white border border-[#E5E0D6] hover:border-[#1A7F74]/50 text-xs font-bold text-[#1E2B4F] cursor-pointer whitespace-nowrap"
          >
            一捧水
          </button>
          <button
            type="button"
            onClick={() => send({ type: 'taisi:action', id: 'rainBtn' })}
            className={`h-8 px-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
              rain
                ? 'bg-[#E5F4F1] border border-[#1A7F74]/40 text-[#1A7F74]'
                : 'bg-white border border-[#E5E0D6] text-[#1E2B4F]'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" />
            <span>细雨</span>
          </button>
          <button
            type="button"
            onClick={() => send({ type: 'taisi:action', id: 'slowBtn' })}
            className={`h-8 px-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
              slow
                ? 'bg-[#E5F4F1] border border-[#1A7F74]/40 text-[#1A7F74]'
                : 'bg-white border border-[#E5E0D6] text-[#1E2B4F]'
            }`}
          >
            <Gauge className="w-3.5 h-3.5" />
            <span>慢动作</span>
          </button>
          <button
            type="button"
            onClick={() => send({ type: 'taisi:action', id: 'dryBtn' })}
            className="h-8 px-2.5 rounded-xl bg-white border border-[#E5E0D6] hover:border-[#1A7F74]/50 text-xs font-bold text-[#1E2B4F] cursor-pointer whitespace-nowrap"
          >
            擦干
          </button>
        </div>
      </main>

      {/* Right Rail: 3D Inspector */}
      <aside className="hidden lg:flex w-72 xl:w-[300px] shrink-0 border-l border-[#E5E0D6] bg-[#FAF8F4] flex-col min-h-0">
        <div className="flex-1 overflow-y-auto studio-scroll p-3.5 space-y-4">
          {/* Interaction Mode */}
          <div className="rounded-2xl border border-[#E5E0D6] bg-white p-3.5 shadow-xs space-y-2.5">
            <div className="text-xs font-bold text-[#1E2B4F]">左键交互模式</div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setInteractMode('water');
                  send({ type: 'taisi:mode', mode: 'water' });
                }}
                className={`h-9 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition ${
                  interactMode === 'water'
                    ? 'bg-[#1A7F74] text-white'
                    : 'bg-[#FAF8F4] border border-[#E5E0D6] text-[#5D5851]'
                }`}
              >
                <MousePointerClick className="w-3.5 h-3.5" />
                <span>泼水 / 拉扯</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setInteractMode('view');
                  send({ type: 'taisi:mode', mode: 'view' });
                }}
                className={`h-9 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition ${
                  interactMode === 'view'
                    ? 'bg-[#1A7F74] text-white'
                    : 'bg-[#FAF8F4] border border-[#E5E0D6] text-[#5D5851]'
                }`}
              >
                <Orbit className="w-3.5 h-3.5" />
                <span>自由视角</span>
              </button>
            </div>
            <p className="text-[10.5px] text-[#7A746C] leading-relaxed">
              右键或滚轮可随时旋转与缩放 3D 视角；选择底部「手拉扯」即可真实拉扯丝袜、拖拽袜口或开启撕破。
            </p>
          </div>

          {/* Camera Views */}
          <div className="rounded-2xl border border-[#E5E0D6] bg-white p-3.5 shadow-xs space-y-2.5">
            <div className="text-xs font-bold text-[#1E2B4F] flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-[#1A7F74]" />
              <span>一键镜头</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {CAMERA_VIEWS.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => send({ type: 'taisi:view', view: v.id })}
                  className="h-8 rounded-lg border border-[#E5E0D6] bg-[#FAF8F4] hover:border-[#1A7F74] hover:text-[#1A7F74] text-[11px] font-semibold text-[#1E2B4F] cursor-pointer transition"
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scenes */}
          <div className="rounded-2xl border border-[#E5E0D6] bg-white p-3.5 shadow-xs space-y-2.5">
            <div className="text-xs font-bold text-[#1E2B4F]">实时 3D 场景</div>
            <div className="flex flex-wrap gap-1.5">
              {SCENE_LIST.map((name, idx) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => {
                    setActiveScene(idx);
                    send({ type: 'taisi:scene', index: idx });
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition cursor-pointer ${
                    activeScene === idx
                      ? 'border-[#1A7F74] bg-[#E5F4F1] text-[#1A7F74]'
                      : 'border-[#E5E0D6] bg-[#FAF8F4] text-[#5D5851] hover:border-[#1A7F74]/50'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* Poses */}
          <div className="rounded-2xl border border-[#E5E0D6] bg-white p-3.5 shadow-xs space-y-2.5">
            <div className="text-xs font-bold text-[#1E2B4F]">常用姿势</div>
            <div className="grid grid-cols-2 gap-1.5">
              {POSE_LIST.map((pose) => (
                <button
                  key={pose}
                  type="button"
                  onClick={() => {
                    setActivePose(pose);
                    send({ type: 'taisi:clickText', container: 'materials', text: pose });
                  }}
                  className={`h-8 rounded-lg text-[11px] font-semibold border transition cursor-pointer ${
                    activePose === pose
                      ? 'border-[#1A7F74] bg-[#E5F4F1] text-[#1A7F74]'
                      : 'border-[#E5E0D6] bg-[#FAF8F4] text-[#5D5851] hover:border-[#1A7F74]/50'
                  }`}
                >
                  {pose}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
