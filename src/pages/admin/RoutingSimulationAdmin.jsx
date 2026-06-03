import React, { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { defaultEngineersData, defaultRoutingQueue, defaultRoutingJobs } from '../../data/defaultData';
import { Play, Check, X, Clock, AlertTriangle, Users, Mail } from 'lucide-react';

const RoutingSimulationAdmin = () => {
  const [engineers, setEngineers] = useLocalStorage('studio_engineers_v6', defaultEngineersData);
  const [queue, setQueue] = useLocalStorage('studio_routing_queue', defaultRoutingQueue);
  const [jobs, setJobs] = useLocalStorage('studio_routing_jobs', defaultRoutingJobs);

  // 指定なしの新規予約を発生させる
  const handleCreateDummyJob = () => {
    // 利用可能なエンジニアをキュー順に探す
    const nextEngineerId = queue.find(id => {
      const eng = engineers.find(e => e.id === id);
      return eng && eng.isAvailableForRouting;
    });

    if (!nextEngineerId) {
      alert('現在アサイン可能なエンジニアがいません。（全員ペナルティ等）');
      return;
    }

    const newJob = {
      id: Date.now(),
      bookingName: `テスト予約 ${Math.floor(Math.random() * 1000)}`,
      currentAssigneeId: nextEngineerId,
      status: 'routing', // 'routing', 'completed', 'unfulfillable'
      contactedIds: [nextEngineerId],
      pendingSince: new Date().toISOString()
    };

    setJobs([...jobs, newJob]);
  };

  // エンジニアが「承認」した場合の処理
  const handleAccept = (jobId, engineerId) => {
    // 1. ジョブを完了にする
    const updatedJobs = jobs.map(j => 
      j.id === jobId ? { ...j, status: 'completed' } : j
    );
    setJobs(updatedJobs);

    // 2. 承認したエンジニアをキューの最後に移動する
    const newQueue = queue.filter(id => id !== engineerId);
    newQueue.push(engineerId);
    setQueue(newQueue);
  };

  // 次のエンジニアを探してアサインする共通関数
  const routeToNext = (jobId, currentAssigneeId, currentJob) => {
    const nextEngineerId = queue.find(id => {
      const eng = engineers.find(e => e.id === id);
      return eng && eng.isAvailableForRouting && !currentJob.contactedIds.includes(id);
    });

    if (nextEngineerId) {
      // 次の人が見つかったのでたらい回し
      const updatedJobs = jobs.map(j => {
        if (j.id === jobId) {
          return {
            ...j,
            currentAssigneeId: nextEngineerId,
            contactedIds: [...j.contactedIds, nextEngineerId],
            pendingSince: new Date().toISOString()
          };
        }
        return j;
      });
      setJobs(updatedJobs);
    } else {
      // 全員断った
      const updatedJobs = jobs.map(j => 
        j.id === jobId ? { ...j, status: 'unfulfillable' } : j
      );
      setJobs(updatedJobs);
    }
  };

  // エンジニアが「拒否」した場合の処理
  const handleReject = (jobId, engineerId) => {
    const currentJob = jobs.find(j => j.id === jobId);
    routeToNext(jobId, engineerId, currentJob);
  };

  // 24時間経過（タイムアウト）した場合の処理
  const handleTimeout = (jobId, engineerId) => {
    // 1. エンジニアのペナルティを増やす
    let shouldDisable = false;
    const updatedEngineers = engineers.map(eng => {
      if (eng.id === engineerId) {
        const newCount = eng.autoCancelCount + 1;
        if (newCount >= 3) {
          shouldDisable = true;
          return { ...eng, autoCancelCount: newCount, isAvailableForRouting: false };
        }
        return { ...eng, autoCancelCount: newCount };
      }
      return eng;
    });
    setEngineers(updatedEngineers);

    if (shouldDisable) {
      alert(`${updatedEngineers.find(e => e.id === engineerId).name} は3回タイムアウトしたため、自動アサイン対象から除外されました。`);
    }

    // 2. 次の人に回す
    const currentJob = jobs.find(j => j.id === jobId);
    routeToNext(jobId, engineerId, currentJob);
  };

  const getEngineerName = (id) => {
    const eng = engineers.find(e => e.id === id);
    return eng ? eng.name : '不明';
  };

  // ペナルティの個別解除（管理者機能）
  const handleResetPenalty = (engineerId) => {
    if (confirm(`このエンジニアのタイムアウトペナルティを解除し、自動アサイン対象に復帰させますか？`)) {
      const updatedEngineers = engineers.map(eng => {
        if (eng.id === engineerId) {
          return { ...eng, autoCancelCount: 0, isAvailableForRouting: true };
        }
        return eng;
      });
      setEngineers(updatedEngineers);
    }
  };

  // 状態のリセット（テスト用）
  const handleReset = () => {
    if(confirm('データ（キュー、ジョブ、エンジニアのペナルティ）を初期状態にリセットしますか？')) {
      setEngineers(defaultEngineersData);
      setQueue(defaultRoutingQueue);
      setJobs(defaultRoutingJobs);
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Play color="var(--accent-color)" /> ルーティングシミュレーター
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            指名なしの予約が来た際に、提携エンジニアへ順番にメールが飛び、承認・拒否・タイムアウトによって順番やアサイン先がどう変わるかをテストできる画面です。
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-outline" onClick={handleReset}>状態をリセット</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        
        {/* 現在のキュー状況 */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={20} /> 現在のアサイン順番（キュー）
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {queue.map((id, index) => {
              const eng = engineers.find(e => e.id === id);
              if (!eng) return null;
              return (
                <div key={id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: eng.isAvailableForRouting ? 'var(--bg-color)' : '#ffe4e6', borderRadius: '0.25rem', borderLeft: `4px solid ${eng.isAvailableForRouting ? 'var(--accent-color)' : '#ef4444'}` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontWeight: 'bold', width: '24px' }}>{index + 1}.</span>
                    <span>{eng.name}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', color: eng.isAvailableForRouting ? 'var(--text-secondary)' : '#ef4444' }}>
                      {eng.isAvailableForRouting ? `タイムアウト: ${eng.autoCancelCount}回` : '受注不可（ペナルティ）'}
                    </div>
                    {!eng.isAvailableForRouting && (
                      <button 
                        onClick={() => handleResetPenalty(id)}
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '0.25rem', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        ペナルティ解除
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* テスト実行 */}
        <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
          <Mail size={48} color="var(--accent-color)" style={{ marginBottom: '1rem' }} />
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>指名なし予約の発生</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            お客様がエンジニアを指定せずに予約フォームを送信した状態をシミュレーションします。
          </p>
          <button className="btn" onClick={handleCreateDummyJob} style={{ width: '100%' }}>
            テスト予約を発生させる
          </button>
        </div>

      </div>

      <h2 style={{ fontSize: '1.4rem', marginBottom: '1rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem' }}>稼働中のルーティング（ジョブ）</h2>
      
      {jobs.length === 0 ? (
        <p style={{ color: 'var(--text-secondary)' }}>現在稼働中のルーティングはありません。</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {jobs.map(job => (
            <div key={job.id} className="card" style={{ padding: '1.5rem', borderLeft: job.status === 'completed' ? '4px solid #10b981' : job.status === 'unfulfillable' ? '4px solid #ef4444' : '4px solid var(--accent-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{job.bookingName}</h3>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    ジョブID: {job.id} | 発生日時: {new Date(job.pendingSince).toLocaleString()}
                  </div>
                </div>
                <div>
                  {job.status === 'completed' && <span style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 'bold' }}>アサイン完了</span>}
                  {job.status === 'unfulfillable' && <span style={{ backgroundColor: '#fee2e2', color: '#991b1b', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 'bold' }}>受注不可（全員辞退）</span>}
                  {job.status === 'routing' && <span style={{ backgroundColor: '#e0f2fe', color: '#075985', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 'bold' }}>アサイン中</span>}
                </div>
              </div>

              {job.status === 'routing' && (
                <div style={{ backgroundColor: 'var(--bg-color)', padding: '1rem', borderRadius: '0.5rem' }}>
                  <div style={{ marginBottom: '1rem', fontWeight: 'bold' }}>
                    現在 <span style={{ color: 'var(--accent-color)', fontSize: '1.2rem', padding: '0 0.25rem' }}>{getEngineerName(job.currentAssigneeId)}</span> に打診メール送信中（返答待ち）...
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button 
                      onClick={() => handleAccept(job.id, job.currentAssigneeId)}
                      style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', backgroundColor: '#10b981', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                      <Check size={16} /> 承認する
                    </button>
                    <button 
                      onClick={() => handleReject(job.id, job.currentAssigneeId)}
                      style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', backgroundColor: '#6b7280', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                      <X size={16} /> 拒否する
                    </button>
                    <button 
                      onClick={() => handleTimeout(job.id, job.currentAssigneeId)}
                      style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                      <Clock size={16} /> 24hタイムアウト（強制）
                    </button>
                  </div>
                </div>
              )}
              
              {job.contactedIds.length > 1 && (
                <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <strong>打診履歴:</strong> {job.contactedIds.map(id => getEngineerName(id)).join(' ➔ ')}
                </div>
              )}
              {job.status === 'completed' && (
                <div style={{ marginTop: '1rem', fontSize: '0.9rem', fontWeight: 'bold', color: '#10b981' }}>
                  最終担当者: {getEngineerName(job.currentAssigneeId)}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RoutingSimulationAdmin;
