/* ============================================
   izmusic 路由管理模块
   处理页面视图切换：首页、歌单详情、歌曲详情、用户中心、消息通知
   ============================================ */

const Router = {
    currentView: 'home',
    currentParams: {},
    isLoggedIn: true,
    
    views: {
        home: {
            selector: '#view-home',
            title: '发现音乐'
        },
        playlist: {
            selector: '#view-playlist',
            title: '歌单详情'
        },
        song: {
            selector: '#view-song',
            title: '歌曲详情'
        },
        user: {
            selector: '#view-user',
            title: '个人中心'
        },
        notifications: {
            selector: '#view-notifications',
            title: '消息通知'
        },
        daily: {
            selector: '#view-daily',
            title: '每日推荐'
        },
        favorites: {
            selector: '#view-favorites',
            title: '我喜欢的音乐'
        },
        recent: {
            selector: '#view-recent',
            title: '最近播放'
        },
        ranking: {
            selector: '#view-ranking',
            title: '排行榜'
        },
        login: {
            selector: '#view-login',
            title: '登录'
        },
        register: {
            selector: '#view-register',
            title: '注册'
        }
    },
    
    init() {
        this.loadLoginState();
        this.bindEvents();
        this.navigate('home');
    },
    
    loadLoginState() {
        const saved = localStorage.getItem('izmusic_loggedIn');
        this.isLoggedIn = saved !== 'false';
    },
    
    saveLoginState() {
        localStorage.setItem('izmusic_loggedIn', this.isLoggedIn);
    },
    
    navigate(viewName, params = {}) {
        if (!this.views[viewName]) {
            console.warn(`Unknown view: ${viewName}`);
            return;
        }
        
        const authRequired = ['user', 'favorites', 'recent', 'notifications'];
        if (authRequired.includes(viewName) && !this.isLoggedIn) {
            this.navigate('login');
            return;
        }
        
        const previousView = this.currentView;
        this.currentView = viewName;
        this.currentParams = params;
        
        Object.keys(this.views).forEach(name => {
            const viewEl = document.querySelector(this.views[name].selector);
            if (viewEl) {
                viewEl.classList.toggle('active', name === viewName);
            }
        });
        
        this.updateNavActive(viewName);
        this.renderView(viewName, params);
        
        const event = new CustomEvent('viewChange', {
            detail: {
                view: viewName,
                params,
                previousView
            }
        });
        document.dispatchEvent(event);
    },
    
    updateNavActive(viewName) {
        document.querySelectorAll('.nav-item[data-view]').forEach(item => {
            const itemView = item.dataset.view;
            item.classList.toggle('active', itemView === viewName);
        });
    },
    
    renderView(viewName, params) {
        switch (viewName) {
            case 'playlist':
                this.renderPlaylistView(params.id);
                break;
            case 'song':
                this.renderSongView(params.id);
                break;
            case 'user':
                this.renderUserView();
                break;
            case 'notifications':
                this.renderNotificationsView();
                break;
            case 'daily':
                this.renderDailyView();
                break;
            case 'favorites':
                this.renderFavoritesView();
                break;
            case 'recent':
                this.renderRecentView();
                break;
            case 'ranking':
                this.renderRankingView(params.type || 'hot');
                break;
            case 'login':
            case 'register':
            case 'home':
            default:
                break;
        }
    },
    
    renderSongList(container, songs, showIndex = true) {
        if (!container) return;
        
        container.innerHTML = songs.map((song, index) => `
            <div class="song-row" onclick="Player.playSongById(${song.id});">
                <div class="text-center" style="width: 40px;">
                    ${showIndex ? `<span class="song-index text-muted text-sm">${(index + 1).toString().padStart(2, '0')}</span>` : ''}
                    <i class="play-icon fas fa-play text-sm" style="color: var(--primary-color); display: none;"></i>
                </div>
                <div class="flex items-center gap-3 flex-1 min-w-0">
                    <div class="w-10 h-10 rounded overflow-hidden shrink-0">
                        <img src="${song.img}" alt="" class="w-full h-full object-cover">
                    </div>
                    <div class="min-w-0 flex-1">
                        <div class="text-sm text-secondary truncate">${song.name}</div>
                        <div class="text-xs text-muted truncate">${song.artist}</div>
                    </div>
                </div>
                <div class="text-sm text-tertiary text-right" style="width: 100px;">${song.album}</div>
                <div class="text-xs text-muted text-center" style="width: 60px;">${song.duration}</div>
            </div>
        `).join('');
    },
    
    renderPlaylistView(playlistId) {
        const playlist = DataStore.getPlaylistById(parseInt(playlistId));
        if (!playlist) return;
        
        const songs = DataStore.getPlaylistSongs(parseInt(playlistId));
        
        const coverEl = document.querySelector('#view-playlist .playlist-cover');
        if (coverEl) coverEl.src = playlist.cover;
        
        const titleEl = document.querySelector('#view-playlist .playlist-title');
        if (titleEl) titleEl.textContent = playlist.name;
        
        const authorEl = document.querySelector('#view-playlist .playlist-author');
        if (authorEl) authorEl.textContent = playlist.author;
        
        const playCountEl = document.querySelector('#view-playlist .playlist-playcount');
        if (playCountEl) playCountEl.textContent = DataStore.formatPlayCount(playlist.playCount);
        
        const songCountEl = document.querySelector('#view-playlist .playlist-songcount');
        if (songCountEl) songCountEl.textContent = `${songs.length} 首歌曲`;
        
        const descEl = document.querySelector('#view-playlist .playlist-description');
        if (descEl) descEl.textContent = playlist.description;
        
        const tagsEl = document.querySelector('#view-playlist .playlist-tags');
        if (tagsEl && playlist.tags) {
            tagsEl.innerHTML = playlist.tags.map(tag => 
                `<span class="px-2 py-1 text-xs rounded-full" style="background: var(--primary-light); color: var(--primary-color);">${tag}</span>`
            ).join('');
        }
        
        const songListEl = document.querySelector('#view-playlist .playlist-songs');
        if (songListEl) {
            this.renderSongList(songListEl, songs);
        }
    },
    
    renderSongView(songId) {
        const song = DataStore.getSongById(parseInt(songId));
        if (!song) return;
        
        const coverEl = document.querySelector('#view-song .song-cover');
        if (coverEl) coverEl.src = song.img;
        
        const titleEl = document.querySelector('#view-song .song-title');
        if (titleEl) titleEl.textContent = song.name;
        
        const artistEl = document.querySelector('#view-song .song-artist');
        if (artistEl) artistEl.textContent = song.artist;
        
        const albumEl = document.querySelector('#view-song .song-album');
        if (albumEl) albumEl.textContent = `专辑：${song.album}`;
        
        const playCountEl = document.querySelector('#view-song .song-playcount');
        if (playCountEl) playCountEl.textContent = `播放：${DataStore.formatPlayCount(song.playCount)}`;
        
        const lyricEl = document.querySelector('#view-song .song-lyric');
        if (lyricEl) {
            lyricEl.innerHTML = song.lyric.split('\n').map(line => 
                `<p class="mb-2" style="color: var(--text-secondary);">${line || '&nbsp;'}</p>`
            ).join('');
        }
        
        const isFavorite = DataStore.isFavoriteSong(song.id);
        const favoriteBtn = document.querySelector('#view-song .favorite-btn');
        if (favoriteBtn) {
            const icon = favoriteBtn.querySelector('i');
            if (isFavorite) {
                icon.className = 'fas fa-heart';
                favoriteBtn.style.color = 'var(--primary-color)';
            } else {
                icon.className = 'far fa-heart';
                favoriteBtn.style.color = '';
            }
        }
        
        this.renderComments(parseInt(songId));
    },
    
    renderComments(songId) {
        const hotComments = DataStore.comments.hot.filter(c => c.songId === songId);
        const newComments = DataStore.comments.newest.filter(c => c.songId === songId);
        
        const allComments = [...DataStore.comments.hot, ...DataStore.comments.newest];
        
        const hotEl = document.querySelector('#view-song .comments-hot');
        if (hotEl) {
            hotEl.innerHTML = allComments.length > 0 ? 
                this.renderCommentList(allComments) : 
                '<p style="color: var(--text-muted);" class="text-center py-8">暂无评论，快来发表第一条评论吧！</p>';
        }
    },
    
    renderCommentList(comments) {
        return comments.map(comment => `
            <div class="flex gap-4 py-4 border-b" style="border-color: var(--border-color);">
                <img src="${comment.user.avatar}" alt="" class="w-10 h-10 rounded-full shrink-0">
                <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-2 mb-1">
                        <span class="text-sm font-medium" style="color: var(--primary-color);">${comment.user.name}</span>
                        <span class="text-xs" style="color: var(--text-muted);">${comment.time}</span>
                    </div>
                    <p class="text-sm mb-2" style="color: var(--text-secondary);">${comment.content}</p>
                    ${comment.replies && comment.replies.length > 0 ? comment.replies.map(reply => `
                        <div class="pl-3 py-2 rounded mt-2" style="background: var(--bg-tertiary);">
                            <span class="text-sm font-medium" style="color: var(--primary-color);">${reply.user.name}</span>
                            <span class="text-sm" style="color: var(--text-muted);"> 回复 ${reply.replyTo || ''}：</span>
                            <span class="text-sm" style="color: var(--text-secondary);">${reply.content}</span>
                            <div class="flex items-center gap-4 mt-1">
                                <span class="text-xs" style="color: var(--text-muted);">${reply.time}</span>
                                <span class="text-xs clickable" style="color: var(--text-tertiary);">
                                    <i class="far fa-thumbs-up mr-1"></i>${reply.likeCount}
                                </span>
                            </div>
                        </div>
                    `).join('') : ''}
                    <div class="flex items-center gap-4 mt-2">
                        <button class="text-xs clickable flex items-center gap-1" style="color: var(--text-tertiary);" onclick="const icon = this.querySelector('i'); const isLiked = icon.classList.contains('fas'); if (isLiked) { icon.className = 'far fa-thumbs-up'; this.style.color = 'var(--text-tertiary)'; } else { icon.className = 'fas fa-thumbs-up'; this.style.color = 'var(--primary-color)'; }">
                            <i class="${comment.isLiked ? 'fas' : 'far'} fa-thumbs-up"></i>
                            <span>${comment.likeCount}</span>
                        </button>
                        <button class="text-xs clickable" style="color: var(--text-tertiary);">
                            <i class="far fa-comment mr-1"></i>回复
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    },
    
    renderUserView() {
        const user = DataStore.user;
        
        const avatarEl = document.querySelector('#view-user .user-avatar');
        if (avatarEl) avatarEl.src = user.avatar;
        
        const nameEl = document.querySelector('#view-user .user-name');
        if (nameEl) nameEl.textContent = user.username;
        
        const levelEl = document.querySelector('#view-user .user-level');
        if (levelEl) levelEl.textContent = `Lv.${user.level}`;
        
        const vipEl = document.querySelector('#view-user .user-vip');
        if (vipEl) vipEl.style.display = user.vip ? 'inline-block' : 'none';
        
        const stats = user.stats;
        const statEls = document.querySelectorAll('#view-user .user-stat-value');
        if (statEls.length >= 4) {
            statEls[0].textContent = DataStore.formatPlayCount(stats.listenSongs);
            statEls[1].textContent = stats.createPlaylists;
            statEls[2].textContent = stats.follow;
            statEls[3].textContent = stats.fans;
        }
        
        const recentSongs = DataStore.getRecentPlaySongs();
        const recentEl = document.querySelector('#view-user .recent-songs');
        if (recentEl) {
            this.renderSongList(recentEl, recentSongs);
        }
    },
    
    renderNotificationsView() {
        const notifications = DataStore.notifications;
        
        const listEl = document.querySelector('#view-notifications .notifications-list');
        if (listEl) {
            listEl.innerHTML = notifications.map(notif => `
                <div class="notification-item flex gap-4 p-4 rounded-lg cursor-pointer transition-colors ${notif.read ? '' : 'unread'}" 
                     style="background: ${notif.read ? 'transparent' : 'var(--primary-light)'};"
                     onmouseenter="this.style.background = 'var(--bg-hover)';"
                     onmouseleave="this.style.background = '${notif.read ? 'transparent' : 'var(--primary-light)'}';">
                    <div class="w-10 h-10 rounded-full flex-center shrink-0" style="background: var(--primary-dark);">
                        <i class="fas ${this.getNotificationIcon(notif.type)}" style="color: var(--primary-color);"></i>
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="flex items-center gap-2 mb-1">
                            <span class="text-sm font-medium" style="color: var(--text-primary);">${notif.title}</span>
                            ${!notif.read ? '<span class="w-2 h-2 rounded-full" style="background: var(--primary-color);"></span>' : ''}
                        </div>
                        <p class="text-sm mb-2" style="color: var(--text-secondary);">${notif.content}</p>
                        <span class="text-xs" style="color: var(--text-muted);">${notif.time}</span>
                    </div>
                </div>
            `).join('');
        }
        
        this.updateNotificationBadge();
    },
    
    getNotificationIcon(type) {
        const icons = {
            comment: 'fa-comment',
            like: 'fa-heart',
            follow: 'fa-user-plus',
            system: 'fa-bell',
            activity: 'fa-gift'
        };
        return icons[type] || 'fa-bell';
    },
    
    updateNotificationBadge() {
        const unread = DataStore.getUnreadNotifications();
        const badgeEl = document.querySelector('.notification-badge');
        if (badgeEl) {
            if (unread.length > 0) {
                badgeEl.style.display = 'block';
                badgeEl.textContent = unread.length > 99 ? '99+' : unread.length;
            } else {
                badgeEl.style.display = 'none';
            }
        }
    },
    
    renderDailyView() {
        const songs = DataStore.getDailyRecommendSongs();
        const container = document.querySelector('#view-daily .daily-songs');
        if (container) {
            this.renderSongList(container, songs);
        }
    },
    
    renderFavoritesView() {
        const songs = DataStore.getFavoriteSongs();
        const container = document.querySelector('#view-favorites .favorite-songs');
        
        if (container) {
            if (songs.length > 0) {
                this.renderSongList(container, songs);
            } else {
                container.innerHTML = `
                    <div class="empty-state py-16 text-center">
                        <i class="far fa-heart text-6xl mb-4" style="color: var(--text-muted); opacity: 0.3;"></i>
                        <p class="text-lg mb-2" style="color: var(--text-tertiary);">还没有收藏歌曲</p>
                        <p class="text-sm" style="color: var(--text-muted);">快去发现喜欢的音乐吧！</p>
                    </div>
                `;
            }
        }
    },
    
    renderRecentView() {
        const songs = DataStore.getRecentPlaySongs();
        const container = document.querySelector('#view-recent .recent-songs');
        
        if (container) {
            if (songs.length > 0) {
                this.renderSongList(container, songs);
            } else {
                container.innerHTML = `
                    <div class="empty-state py-16 text-center">
                        <i class="fas fa-history text-6xl mb-4" style="color: var(--text-muted); opacity: 0.3;"></i>
                        <p class="text-lg mb-2" style="color: var(--text-tertiary);">还没有播放记录</p>
                        <p class="text-sm" style="color: var(--text-muted);">开始播放音乐吧！</p>
                    </div>
                `;
            }
        }
    },
    
    renderRankingView(type = 'hot') {
        const rankList = DataStore.getRankList(type);
        const container = document.querySelector('#view-ranking .ranking-songs');
        
        const tabs = document.querySelectorAll('#view-ranking .ranking-tab');
        tabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.type === type);
        });
        
        if (container) {
            container.innerHTML = rankList.map((item, index) => {
                const song = item.song;
                if (!song) return '';
                
                const rankColor = item.rank <= 3 ? 'var(--primary-color)' : 'var(--text-tertiary)';
                const changeIcon = DataStore.getRankChangeIcon(item.change);
                const changeColor = DataStore.getRankChangeColor(item.change);
                
                return `
                    <div class="song-row flex items-center gap-4 p-4 cursor-pointer transition-colors" 
                         onclick="Player.playSongById(${song.id});">
                        <div class="text-center" style="width: 50px;">
                            <span class="text-lg font-bold" style="color: ${rankColor};">${item.rank}</span>
                        </div>
                        <div class="text-center" style="width: 40px;">
                            <i class="fas ${changeIcon} text-xs" style="color: ${changeColor};"></i>
                        </div>
                        <div class="flex items-center gap-3 flex-1 min-w-0">
                            <div class="w-12 h-12 rounded overflow-hidden shrink-0">
                                <img src="${song.img}" alt="" class="w-full h-full object-cover">
                            </div>
                            <div class="min-w-0 flex-1">
                                <div class="text-sm font-medium truncate" style="color: var(--text-secondary);">${song.name}</div>
                                <div class="text-xs truncate" style="color: var(--text-muted);">${song.artist}</div>
                            </div>
                        </div>
                        <div class="text-xs text-right" style="width: 100px; color: var(--text-muted);">
                            ${DataStore.formatPlayCount(item.playCount)}
                        </div>
                    </div>
                `;
            }).join('');
        }
    },
    
    toggleFavorite(songId) {
        const isNowFavorite = DataStore.toggleFavoriteSong(songId);
        
        const favoriteBtn = document.querySelector('#view-song .favorite-btn');
        if (favoriteBtn) {
            const icon = favoriteBtn.querySelector('i');
            if (isNowFavorite) {
                icon.className = 'fas fa-heart';
                favoriteBtn.style.color = 'var(--primary-color)';
            } else {
                icon.className = 'far fa-heart';
                favoriteBtn.style.color = '';
            }
        }
    },
    
    login(username, password) {
        if (username && password) {
            this.isLoggedIn = true;
            this.saveLoginState();
            this.navigate('home');
            return true;
        }
        return false;
    },
    
    register(username, email, password) {
        if (username && email && password) {
            this.isLoggedIn = true;
            this.saveLoginState();
            this.navigate('home');
            return true;
        }
        return false;
    },
    
    logout() {
        this.isLoggedIn = false;
        this.saveLoginState();
        this.navigate('home');
    },
    
    bindEvents() {
        document.addEventListener('click', (e) => {
            const playlistLink = e.target.closest('[data-playlist]');
            if (playlistLink) {
                e.preventDefault();
                const id = playlistLink.dataset.playlist;
                this.navigate('playlist', { id });
            }
            
            const songLink = e.target.closest('[data-song]');
            if (songLink) {
                e.preventDefault();
                const id = songLink.dataset.song;
                this.navigate('song', { id });
            }
            
            const navLink = e.target.closest('[data-view]');
            if (navLink) {
                e.preventDefault();
                const view = navLink.dataset.view;
                this.navigate(view);
            }
            
            const rankingTab = e.target.closest('[data-rank-type]');
            if (rankingTab) {
                e.preventDefault();
                const type = rankingTab.dataset.rankType;
                this.renderRankingView(type);
            }
            
            const favoriteBtn = e.target.closest('.favorite-btn');
            if (favoriteBtn && this.currentView === 'song') {
                e.preventDefault();
                this.toggleFavorite(parseInt(this.currentParams.id));
            }
        });
        
        const backBtns = document.querySelectorAll('.back-btn');
        backBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.navigate('home');
            });
        });
        
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const username = document.getElementById('loginUsername')?.value;
                const password = document.getElementById('loginPassword')?.value;
                this.login(username, password);
            });
        }
        
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const username = document.getElementById('registerUsername')?.value;
                const email = document.getElementById('registerEmail')?.value;
                const password = document.getElementById('registerPassword')?.value;
                this.register(username, email, password);
            });
        }
        
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }
    }
};
