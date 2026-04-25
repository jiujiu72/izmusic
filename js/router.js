/* ============================================
   izmusic 路由管理模块
   处理页面视图切换：首页、歌单详情、歌曲详情、用户中心、消息通知
   ============================================ */

const Router = {
    currentView: 'home',
    currentParams: {},
    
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
        }
    },
    
    init() {
        this.bindEvents();
        this.navigate('home');
    },
    
    navigate(viewName, params = {}) {
        if (!this.views[viewName]) {
            console.warn(`Unknown view: ${viewName}`);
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
            case 'home':
            default:
                break;
        }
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
            songListEl.innerHTML = songs.map((song, index) => `
                <div class="song-item grid grid-cols-12 gap-4 px-5 py-3.5 cursor-pointer items-center group" onclick="Player.playSongById(${song.id});">
                    <div class="col-span-1 text-sm group-hover:hidden" style="color: var(--text-muted);">${(index + 1).toString().padStart(2, '0')}</div>
                    <div class="col-span-1 hidden group-hover:block">
                        <i class="fas fa-play text-sm" style="color: var(--primary-color);"></i>
                    </div>
                    <div class="col-span-5 flex items-center gap-3">
                        <div class="w-10 h-10 rounded overflow-hidden shrink-0">
                            <img src="${song.img}" alt="" class="w-full h-full object-cover">
                        </div>
                        <div class="min-w-0">
                            <div class="text-sm truncate" style="color: var(--text-secondary);">${song.name}</div>
                        </div>
                    </div>
                    <div class="col-span-3 text-sm truncate" style="color: var(--text-tertiary);">${song.artist}</div>
                    <div class="col-span-2 text-sm truncate" style="color: var(--text-tertiary);">${song.album}</div>
                    <div class="col-span-1 text-center">
                        <span class="text-xs" style="color: var(--text-muted);">${song.duration}</span>
                    </div>
                </div>
            `).join('');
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
        
        this.renderComments(parseInt(songId));
    },
    
    renderComments(songId) {
        const hotComments = DataStore.getSongComments(songId, 'hot');
        const newComments = DataStore.getSongComments(songId, 'newest');
        
        const hotEl = document.querySelector('#view-song .comments-hot');
        if (hotEl) {
            hotEl.innerHTML = hotComments.length > 0 ? 
                this.renderCommentList(hotComments) : 
                '<p style="color: var(--text-muted);" class="text-center py-8">暂无精彩评论</p>';
        }
        
        const newEl = document.querySelector('#view-song .comments-newest');
        if (newEl) {
            newEl.innerHTML = newComments.length > 0 ? 
                this.renderCommentList(newComments) : 
                '<p style="color: var(--text-muted);" class="text-center py-8">暂无最新评论</p>';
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
                        <button class="text-xs clickable flex items-center gap-1" style="color: var(--text-tertiary);" onclick="this.classList.toggle('liked'); const icon = this.querySelector('i'); if (this.classList.contains('liked')) { icon.className = 'fas fa-thumbs-up'; this.style.color = 'var(--primary-color)'; } else { icon.className = 'far fa-thumbs-up'; }">
                            <i class="far fa-thumbs-up"></i>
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
        
        const recentSongs = user.recentPlay.map(id => DataStore.getSongById(id)).filter(Boolean);
        const recentEl = document.querySelector('#view-user .recent-songs');
        if (recentEl) {
            recentEl.innerHTML = recentSongs.map((song, index) => `
                <div class="song-item flex items-center gap-4 px-4 py-3 cursor-pointer group" onclick="Player.playSongById(${song.id});">
                    <span class="text-sm w-6 text-center group-hover:hidden" style="color: var(--text-muted);">${index + 1}</span>
                    <div class="hidden group-hover:block w-6 text-center">
                        <i class="fas fa-play text-xs" style="color: var(--primary-color);"></i>
                    </div>
                    <div class="w-10 h-10 rounded overflow-hidden shrink-0">
                        <img src="${song.img}" alt="" class="w-full h-full object-cover">
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="text-sm truncate" style="color: var(--text-secondary);">${song.name}</div>
                        <div class="text-xs truncate" style="color: var(--text-muted);">${song.artist}</div>
                    </div>
                    <span class="text-xs shrink-0" style="color: var(--text-muted);">${song.duration}</span>
                </div>
            `).join('');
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
        });
        
        const backBtns = document.querySelectorAll('.back-btn');
        backBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.navigate('home');
            });
        });
    }
};
