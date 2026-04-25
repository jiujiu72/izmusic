/* ============================================
   izmusic 播放器模块
   修复：播放进度跳过两秒的问题
   改进：使用时间戳计算进度，避免后台暂停导致的跳变
   ============================================ */

const Player = {
    isPlaying: false,
    isLiked: false,
    isRandom: false,
    loopMode: 0,
    volume: 70,
    isMuted: false,
    
    currentIndex: 0,
    currentSong: null,
    
    lastUpdateTime: 0,
    progressInterval: null,
    animationFrame: null,
    
    playlists: [],
    currentPlaylist: null,
    
    init() {
        this.loadState();
        this.bindEvents();
        this.updateUI();
    },
    
    loadState() {
        const savedVolume = localStorage.getItem('izmusic_volume');
        if (savedVolume) {
            this.volume = parseInt(savedVolume);
        }
        
        const savedMuted = localStorage.getItem('izmusic_muted');
        if (savedMuted) {
            this.isMuted = savedMuted === 'true';
        }
        
        const savedLoopMode = localStorage.getItem('izmusic_loopMode');
        if (savedLoopMode) {
            this.loopMode = parseInt(savedLoopMode);
        }
        
        const savedRandom = localStorage.getItem('izmusic_random');
        if (savedRandom) {
            this.isRandom = savedRandom === 'true';
        }
        
        const savedIndex = localStorage.getItem('izmusic_currentIndex');
        if (savedIndex) {
            this.currentIndex = parseInt(savedIndex);
        }
        
        this.currentSong = DataStore.songs[this.currentIndex] || DataStore.songs[0];
    },
    
    saveState() {
        localStorage.setItem('izmusic_volume', this.volume);
        localStorage.setItem('izmusic_muted', this.isMuted);
        localStorage.setItem('izmusic_loopMode', this.loopMode);
        localStorage.setItem('izmusic_random', this.isRandom);
        localStorage.setItem('izmusic_currentIndex', this.currentIndex);
    },
    
    togglePlay() {
        this.isPlaying = !this.isPlaying;
        this.updatePlayButton();
        
        if (this.isPlaying) {
            this.startProgress();
        } else {
            this.stopProgress();
        }
        
        this.emitEvent('playStateChange', { isPlaying: this.isPlaying });
    },
    
    updatePlayButton() {
        const btn = document.getElementById('playBtn');
        if (btn) {
            const icon = btn.querySelector('i');
            if (this.isPlaying) {
                icon.className = 'fas fa-pause text-sm';
                icon.style.color = 'var(--bg-card)';
            } else {
                icon.className = 'fas fa-play text-sm ml-0.5';
                icon.style.color = 'var(--bg-card)';
            }
        }
    },
    
    startProgress() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
            this.animationFrame = null;
        }
        
        this.lastUpdateTime = performance.now();
        
        const updateProgress = (currentTime) => {
            if (!this.isPlaying) return;
            
            const deltaTime = (currentTime - this.lastUpdateTime) / 1000;
            this.lastUpdateTime = currentTime;
            
            if (deltaTime > 0 && deltaTime < 5) {
                const song = this.currentSong || DataStore.songs[this.currentIndex];
                if (song && song.durationSeconds) {
                    const progressIncrement = (deltaTime / song.durationSeconds) * 100;
                    const progressBar = document.getElementById('progressBar');
                    const currentProgress = progressBar ? parseFloat(progressBar.value) : 0;
                    
                    let newProgress = currentProgress + progressIncrement;
                    
                    if (newProgress >= 100) {
                        if (this.loopMode === 2) {
                            newProgress = 0;
                        } else {
                            this.nextSong();
                            return;
                        }
                    }
                    
                    if (progressBar) {
                        progressBar.value = newProgress;
                    }
                    
                    this.updateTimeDisplay(newProgress);
                }
            }
            
            this.animationFrame = requestAnimationFrame(updateProgress);
        };
        
        this.animationFrame = requestAnimationFrame(updateProgress);
    },
    
    stopProgress() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
            this.animationFrame = null;
        }
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
            this.progressInterval = null;
        }
    },
    
    seekTo(value) {
        const progressBar = document.getElementById('progressBar');
        if (progressBar) {
            progressBar.value = value;
        }
        this.updateTimeDisplay(parseFloat(value));
        this.lastUpdateTime = performance.now();
    },
    
    updateTimeDisplay(progress) {
        const song = this.currentSong || DataStore.songs[this.currentIndex];
        if (!song) return;
        
        const totalSeconds = song.durationSeconds;
        const currentSeconds = Math.floor((progress / 100) * totalSeconds);
        const currentMin = Math.floor(currentSeconds / 60);
        const currentSec = currentSeconds % 60;
        
        const currentTimeEl = document.getElementById('currentTime');
        const totalTimeEl = document.getElementById('totalTime');
        
        if (currentTimeEl) {
            currentTimeEl.textContent = `${currentMin}:${currentSec.toString().padStart(2, '0')}`;
        }
        if (totalTimeEl) {
            totalTimeEl.textContent = DataStore.formatDuration(totalSeconds);
        }
    },
    
    prevSong() {
        if (this.isRandom) {
            this.currentIndex = Math.floor(Math.random() * DataStore.songs.length);
        } else {
            this.currentIndex = (this.currentIndex - 1 + DataStore.songs.length) % DataStore.songs.length;
        }
        
        this.updateSongInfo();
        this.resetProgress();
        
        if (this.isPlaying) {
            this.startProgress();
        }
        
        this.saveState();
    },
    
    nextSong() {
        if (this.isRandom) {
            let newIndex;
            do {
                newIndex = Math.floor(Math.random() * DataStore.songs.length);
            } while (newIndex === this.currentIndex && DataStore.songs.length > 1);
            this.currentIndex = newIndex;
        } else {
            this.currentIndex = (this.currentIndex + 1) % DataStore.songs.length;
        }
        
        this.updateSongInfo();
        this.resetProgress();
        
        if (this.isPlaying) {
            this.startProgress();
        }
        
        this.saveState();
    },
    
    resetProgress() {
        const progressBar = document.getElementById('progressBar');
        if (progressBar) {
            progressBar.value = 0;
        }
        this.updateTimeDisplay(0);
        this.lastUpdateTime = performance.now();
    },
    
    updateSongInfo() {
        const song = DataStore.songs[this.currentIndex];
        if (!song) return;
        
        this.currentSong = song;
        
        const songEl = document.getElementById('currentSong');
        const artistEl = document.getElementById('currentArtist');
        const albumEl = document.getElementById('currentAlbum');
        
        if (songEl) songEl.textContent = song.name;
        if (artistEl) artistEl.textContent = song.artist;
        if (albumEl) albumEl.src = song.img;
        
        this.updateTimeDisplay(0);
        
        this.emitEvent('songChange', { song, index: this.currentIndex });
    },
    
    playSongByIndex(index) {
        if (index >= 0 && index < DataStore.songs.length) {
            const wasPlaying = this.isPlaying;
            
            this.currentIndex = index;
            this.updateSongInfo();
            this.resetProgress();
            
            if (!this.isPlaying) {
                this.isPlaying = true;
                this.updatePlayButton();
            }
            
            this.startProgress();
            this.saveState();
        }
    },
    
    playSongById(songId) {
        const index = DataStore.songs.findIndex(s => s.id === songId);
        if (index !== -1) {
            this.playSongByIndex(index);
        }
    },
    
    toggleLike(btn) {
        this.isLiked = !this.isLiked;
        if (btn) {
            const icon = btn.querySelector('i');
            if (this.isLiked) {
                icon.className = 'fas fa-heart';
                icon.style.color = 'var(--primary-color)';
            } else {
                icon.className = 'far fa-heart';
                icon.style.color = '';
            }
        }
    },
    
    toggleRandom(btn) {
        this.isRandom = !this.isRandom;
        if (btn) {
            if (this.isRandom) {
                btn.className = 'transition-colors';
                btn.style.color = 'var(--primary-color)';
            } else {
                btn.className = 'transition-colors';
                btn.style.color = 'var(--text-tertiary)';
            }
        }
        this.saveState();
    },
    
    toggleLoop(btn) {
        this.loopMode = (this.loopMode + 1) % 3;
        if (btn) {
            const icon = btn.querySelector('i');
            switch (this.loopMode) {
                case 0:
                    btn.className = 'transition-colors';
                    btn.style.color = 'var(--text-tertiary)';
                    if (icon) icon.className = 'fas fa-redo';
                    break;
                case 1:
                    btn.className = 'transition-colors';
                    btn.style.color = 'var(--primary-color)';
                    if (icon) icon.className = 'fas fa-redo';
                    break;
                case 2:
                    btn.className = 'transition-colors';
                    btn.style.color = 'var(--primary-color)';
                    if (icon) icon.className = 'fas fa-redo-alt';
                    break;
            }
        }
        this.saveState();
    },
    
    setVolume(value) {
        this.volume = parseInt(value);
        this.isMuted = this.volume === 0;
        this.updateVolumeIcon();
        this.saveState();
    },
    
    toggleMute() {
        this.isMuted = !this.isMuted;
        const volumeBar = document.getElementById('volumeBar');
        if (volumeBar) {
            if (this.isMuted) {
                volumeBar.dataset.previousValue = volumeBar.value;
                volumeBar.value = 0;
            } else {
                volumeBar.value = volumeBar.dataset.previousValue || this.volume;
                this.volume = parseInt(volumeBar.value);
            }
        }
        this.updateVolumeIcon();
        this.saveState();
    },
    
    updateVolumeIcon() {
        const btn = document.getElementById('volumeBtn');
        if (!btn) return;
        
        const icon = btn.querySelector('i');
        if (!icon) return;
        
        const currentVol = this.isMuted ? 0 : this.volume;
        
        if (currentVol === 0) {
            icon.className = 'fas fa-volume-mute';
        } else if (currentVol < 50) {
            icon.className = 'fas fa-volume-down';
        } else {
            icon.className = 'fas fa-volume-up';
        }
    },
    
    updateUI() {
        this.updateSongInfo();
        
        const volumeBar = document.getElementById('volumeBar');
        if (volumeBar) {
            volumeBar.value = this.isMuted ? 0 : this.volume;
        }
        this.updateVolumeIcon();
        
        const randomBtn = document.querySelector('[onclick*="toggleRandom"]') || 
                          document.querySelector('.fa-random')?.closest('button');
        if (randomBtn) {
            if (this.isRandom) {
                randomBtn.style.color = 'var(--primary-color)';
            }
        }
        
        const loopBtn = document.querySelector('[onclick*="toggleLoop"]') ||
                       document.querySelector('.fa-redo')?.closest('button');
        if (loopBtn) {
            const icon = loopBtn.querySelector('i');
            if (this.loopMode === 2 && icon) {
                icon.className = 'fas fa-redo-alt';
            }
            if (this.loopMode > 0) {
                loopBtn.style.color = 'var(--primary-color)';
            }
        }
    },
    
    bindEvents() {
        const progressBar = document.getElementById('progressBar');
        if (progressBar) {
            progressBar.addEventListener('input', (e) => {
                this.seekTo(e.target.value);
            });
        }
        
        const volumeBar = document.getElementById('volumeBar');
        if (volumeBar) {
            volumeBar.addEventListener('input', (e) => {
                this.setVolume(e.target.value);
            });
        }
    },
    
    emitEvent(eventName, data) {
        const event = new CustomEvent(eventName, { detail: data });
        document.dispatchEvent(event);
    }
};
