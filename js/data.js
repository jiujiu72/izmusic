/* ============================================
   izmusic 数据管理模块
   包含：歌曲数据、歌单数据、用户数据、消息数据、评论数据
   ============================================ */

const DataStore = {
    songs: [
        {
            id: 1,
            name: '晴天',
            artist: '周杰伦',
            album: '叶惠美',
            duration: '4:32',
            durationSeconds: 272,
            img: 'https://picsum.photos/300/300?random=101',
            playCount: 12568000,
            lyric: `故事的小黄花
从出生那年就飘着
童年的荡秋千
随记忆一直晃到现在

Re So So Si Do Si La
So La Si Si Si Si La Si La So
吹着前奏望着天空
我想起花瓣试着掉落

为你翘课的那一天
花落的那一天
教室的那一间
我怎么看不见
消失的下雨天
我好想再淋一遍

没想到失去的勇气我还留着
好想再问一遍
你会等待还是离开

刮风这天我试过握着你手
但偏偏雨渐渐大到我看你不见
还要多久我才能在你身边
等到放晴的那天也许我会比较好一点

从前从前有个人爱你很久
但偏偏风渐渐把距离吹得好远
好不容易又能再多爱一天
但故事的最后你好像还是说了拜拜`,
            comments: []
        },
        {
            id: 2,
            name: '起风了',
            artist: '买辣椒也用券',
            album: '起风了',
            duration: '5:21',
            durationSeconds: 321,
            img: 'https://picsum.photos/300/300?random=102',
            playCount: 8923000,
            lyric: `这一路上走走停停
顺着少年漂流的痕迹
迈出车站的前一刻
竟有些犹豫

不禁笑这近乡情怯
仍无可避免
而长野的天
依旧那么暖
风吹起了从前

从前初识这世间
万般流连
看着天边似在眼前
也甘愿赴汤蹈火去走它一遍

如今走过这世间
万般流连
翻过岁月不同侧脸
措不及防闯入你的笑颜

我曾难自拔于世界之大
也沉溺于其中梦话
不得真假 不做挣扎 不惧笑话

我曾将青春翻涌成她
也曾指尖弹出盛夏
心之所动 且就随缘去吧

逆着光行走 任风吹雨打`,
            comments: []
        },
        {
            id: 3,
            name: '孤勇者',
            artist: '陈奕迅',
            album: '孤勇者',
            duration: '4:16',
            durationSeconds: 256,
            img: 'https://picsum.photos/300/300?random=103',
            playCount: 23568000,
            lyric: `都是勇敢的
你额头的伤口你的不同你犯的错
都不必隐藏
你破旧的玩偶你的面具你的自我

他们说要带着光驯服每一头怪兽
他们说要缝好你的伤没有人爱小丑
为何孤独不可光荣
人只有不完美值得歌颂
谁说污泥满身的不算英雄

爱你孤身走暗巷
爱你不跪的模样
爱你对峙过绝望
不肯哭一场
爱你破烂的衣裳
却敢堵命运的枪
爱你和我那么像
缺口都一样

去吗 配吗 这褴褛的披风
战吗 战啊 以最卑微的梦
致那黑夜中的呜咽与怒吼
谁说站在光里的才算英雄

他们说要戒了你的狂
就像擦掉了污垢
他们说要顺台阶而上
而代价是低头
那就让我不可乘风
你一样骄傲着那种孤勇
谁说对弈平凡的不算英雄`,
            comments: []
        },
        {
            id: 4,
            name: '稻香',
            artist: '周杰伦',
            album: '魔杰座',
            duration: '3:43',
            durationSeconds: 223,
            img: 'https://picsum.photos/300/300?random=104',
            playCount: 15682000,
            lyric: `对这个世界如果你有太多的抱怨
跌倒了就不敢继续往前走
为什么人要这么的脆弱堕落

请你打开电视看看
多少人为生命在努力勇敢的走下去
我们是不是该知足
珍惜一切就算没有拥有

还记得你说家是唯一的城堡
随着稻香河流继续奔跑
微微笑 小时候的梦我知道
不要哭让萤火虫带着你逃跑
乡间的歌谣永远的依靠
回家吧 回到最初的美好

不要这么容易就想放弃
就像我说的
追不到的梦想换个梦不就得了
为自己的人生鲜艳上色
先把爱涂上喜欢的颜色

笑一个吧 功成名就不是目的
让自己快乐快乐这才叫做意义
童年的纸飞机
现在终于飞回我手里`,
            comments: []
        },
        {
            id: 5,
            name: '光年之外',
            artist: '邓紫棋',
            album: '光年之外',
            duration: '4:28',
            durationSeconds: 268,
            img: 'https://picsum.photos/300/300?random=105',
            playCount: 7569000,
            lyric: `感受停在我发端的指尖
如何瞬间冻结时间
记住望着我坚定的双眼
也许已经没有明天

面对浩瀚的星海
我们微小得像尘埃
漂浮在一片无奈
缘份让我们相遇乱世以外
命运却要我们危难中相爱
也许未来遥远在光年之外
我愿守候未知里为你等待

我没想到为了你我能疯狂到
山崩海啸没有你根本不想逃
我的大脑为了你已经疯狂到
脉搏心跳没有你根本不重要

一双围在我胸口的臂弯
足够抵挡天旋地转
一种执迷不放手的倔强
足以点燃所有希望

宇宙磅礡而冷漠
我们的爱微小而闪烁
颠簸却如此忘我`,
            comments: []
        },
        {
            id: 6,
            name: '夜曲',
            artist: '周杰伦',
            album: '十一月的萧邦',
            duration: '4:35',
            durationSeconds: 275,
            img: 'https://picsum.photos/300/300?random=106',
            playCount: 18923000,
            lyric: `一群嗜血的蚂蚁被腐肉所吸引
我面无表情看孤独的风景
失去你爱恨开始分明
失去你还有什么事好关心

当鸽子不再象征和平
我终于被提醒
广场上喂食的是秃鹰
我用漂亮的押韵
形容被掠夺一空的爱情

啊乌云开始遮蔽夜色不干净
公园里葬礼的回音在漫天飞行
送你的白色玫瑰
在纯黑的环境凋零
乌鸦在树枝上诡异的很安静

静静听我黑色的大衣
想温暖你日渐冰冷的回忆
走过的走过的生命
啊四周弥漫雾气
我在空旷的墓地
老去后还爱你

为你弹奏肖邦的夜曲
纪念我死去的爱情
跟夜风一样的声音
心碎的很好听
手在键盘敲很轻
我给的思念很小心
你埋葬的地方叫幽冥`,
            comments: []
        },
        {
            id: 7,
            name: '七里香',
            artist: '周杰伦',
            album: '七里香',
            duration: '4:59',
            durationSeconds: 299,
            img: 'https://picsum.photos/300/300?random=107',
            playCount: 16852000,
            lyric: `窗外的麻雀在电线杆上多嘴
你说这一句很有夏天的感觉
手中的铅笔在纸上来来回回
我用几行字形容你是我的谁

秋刀鱼的滋味猫跟你都想了解
初恋的香味就这样被我们寻回
那温暖的阳光像刚摘的鲜艳草莓
你说你舍不得吃掉这一种感觉

雨下整夜我的爱溢出就像雨水
院子落叶跟我的思念厚厚一叠
几句是非也无法将我的热情冷却
你出现在我诗的每一页

雨下整夜我的爱溢出就像雨水
窗台蝴蝶像诗里纷飞的美丽章节
我接着写把永远爱你写进诗的结尾
你是我唯一想要的了解`,
            comments: []
        },
        {
            id: 8,
            name: '青花瓷',
            artist: '周杰伦',
            album: '我很忙',
            duration: '3:59',
            durationSeconds: 239,
            img: 'https://picsum.photos/300/300?random=108',
            playCount: 14568000,
            lyric: `素胚勾勒出青花笔锋浓转淡
瓶身描绘的牡丹一如你初妆
冉冉檀香透过窗心事我了然
宣纸上走笔至此搁一半

釉色渲染仕女图韵味被私藏
而你嫣然的一笑如含苞待放
你的美一缕飘散
去到我去不了的地方

天青色等烟雨而我在等你
炊烟袅袅升起隔江千万里
在瓶底书汉隶仿前朝的飘逸
就当我为遇见你伏笔

天青色等烟雨而我在等你
月色被打捞起晕开了结局
如传世的青花瓷自顾自美丽
你眼带笑意`,
            comments: []
        },
        {
            id: 9,
            name: '告白气球',
            artist: '周杰伦',
            album: '周杰伦的床边故事',
            duration: '3:26',
            durationSeconds: 206,
            img: 'https://picsum.photos/300/300?random=109',
            playCount: 21568000,
            lyric: `塞纳河畔左岸的咖啡
我手一杯品尝你的美
留下唇印的嘴

花店玫瑰名字写错谁
告白气球风吹到对街
微笑在天上飞

你说你有点难追
想让我知难而退
礼物不需挑最贵
只要香榭的落叶
喔营造浪漫的约会
不害怕搞砸一切
拥有你就拥有全世界

亲爱的爱上你从那天起
甜蜜的很轻易
亲爱的别任性你的眼睛
在说我愿意`,
            comments: []
        },
        {
            id: 10,
            name: '演员',
            artist: '薛之谦',
            album: '绅士',
            duration: '4:21',
            durationSeconds: 261,
            img: 'https://picsum.photos/300/300?random=110',
            playCount: 17852000,
            lyric: `简单点说话的方式简单点
递进的情绪请省略
你又不是个演员
别设计那些情节

没意见我只想看看你怎么圆
你难过的太表面像没天赋的演员
观众一眼能看见

该配合你演出的我演视而不见
在逼一个最爱你的人即兴表演
什么时候我们开始收起了底线
顺应时代的改变看那些拙劣的表演

可你曾经那么爱我干嘛演出细节
我该变成什么样子才能延缓厌倦
原来当爱放下防备后的这些那些
才是考验`,
            comments: []
        }
    ],

    playlists: [
        {
            id: 1,
            name: '那些治愈心灵的纯音乐精选',
            cover: 'https://picsum.photos/300/300?random=201',
            author: '音乐精选',
            playCount: 125600,
            songCount: 35,
            createTime: '2024-01-15',
            description: '在繁忙的生活中，让这些纯音乐治愈你的心灵。适合工作、学习、放松时聆听。',
            tags: ['治愈', '纯音乐', '放松'],
            songs: [1, 2, 4, 5, 6, 7, 8]
        },
        {
            id: 2,
            name: '华语流行经典精选集',
            cover: 'https://picsum.photos/300/300?random=202',
            author: '流行音乐馆',
            playCount: 83200,
            songCount: 50,
            createTime: '2024-02-20',
            description: '收录华语乐坛最经典的流行歌曲，让你重温那些年的美好记忆。',
            tags: ['华语', '流行', '经典'],
            songs: [1, 3, 4, 6, 7, 8, 9, 10]
        },
        {
            id: 3,
            name: '欧美热门歌曲排行榜',
            cover: 'https://picsum.photos/300/300?random=203',
            author: '欧美音乐榜',
            playCount: 52100,
            songCount: 40,
            createTime: '2024-03-10',
            description: '最新欧美热门歌曲，Billboard、UK榜一网打尽，紧跟全球流行趋势。',
            tags: ['欧美', '流行', '排行榜'],
            songs: [2, 3, 5, 7, 9]
        },
        {
            id: 4,
            name: '轻音乐助眠合集',
            cover: 'https://picsum.photos/300/300?random=204',
            author: '助眠音乐',
            playCount: 201500,
            songCount: 60,
            createTime: '2024-01-05',
            description: '精选柔和的轻音乐，帮助你放松身心，快速进入睡眠状态。',
            tags: ['助眠', '轻音乐', '放松'],
            songs: [1, 2, 4, 5, 6, 8]
        },
        {
            id: 5,
            name: '节奏控 | 电子音乐精选',
            cover: 'https://picsum.photos/300/300?random=205',
            author: '电音爱好者',
            playCount: 158900,
            songCount: 45,
            createTime: '2024-02-28',
            description: '精选全球顶级电子音乐，超强节奏，适合运动、开车时聆听。',
            tags: ['电子', '节奏', '运动'],
            songs: [2, 3, 5, 6, 9, 10]
        },
        {
            id: 6,
            name: '我喜欢的音乐',
            cover: 'https://picsum.photos/300/300?random=206',
            author: '用户',
            playCount: 0,
            songCount: 128,
            createTime: '2023-12-01',
            description: '收藏的喜欢的音乐，随时想听就听。',
            tags: ['收藏', '喜欢'],
            songs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
            isFavorite: true
        },
        {
            id: 7,
            name: '每日推荐',
            cover: 'https://picsum.photos/300/300?random=207',
            author: 'izmusic官方',
            playCount: 568200,
            songCount: 30,
            createTime: '2024-04-25',
            description: '根据你的音乐口味，每天为你推荐30首好歌。',
            tags: ['推荐', '每日', '精选'],
            songs: [1, 3, 5, 7, 9, 2, 4, 6, 8, 10],
            isDaily: true
        }
    ],

    singers: [
        {
            id: 1,
            name: '周杰伦',
            avatar: 'https://picsum.photos/200/200?random=301',
            fans: 25680000,
            songCount: 300,
            albumCount: 15,
            description: '华语乐坛天王级歌手，创作型音乐人，代表作《晴天》《七里香》《青花瓷》等。'
        },
        {
            id: 2,
            name: '林俊杰',
            avatar: 'https://picsum.photos/200/200?random=302',
            fans: 18920000,
            songCount: 250,
            albumCount: 14,
            description: '新加坡华语流行歌手、词曲创作者、音乐制作人，代表作《江南》《曹操》等。'
        },
        {
            id: 3,
            name: '陈奕迅',
            avatar: 'https://picsum.photos/200/200?random=303',
            fans: 22350000,
            songCount: 400,
            albumCount: 20,
            description: '香港著名歌手，被誉为"歌神"接班人，代表作《十年》《浮夸》《富士山下》等。'
        },
        {
            id: 4,
            name: '薛之谦',
            avatar: 'https://picsum.photos/200/200?random=304',
            fans: 15680000,
            songCount: 150,
            albumCount: 8,
            description: '华语流行歌手、音乐制作人，代表作《演员》《丑八怪》《刚刚好》等。'
        },
        {
            id: 5,
            name: '邓紫棋',
            avatar: 'https://picsum.photos/200/200?random=305',
            fans: 12560000,
            songCount: 180,
            albumCount: 10,
            description: '香港创作型女歌手，代表作《光年之外》《泡沫》《喜欢你》等。'
        },
        {
            id: 6,
            name: '华晨宇',
            avatar: 'https://picsum.photos/200/200?random=306',
            fans: 10230000,
            songCount: 120,
            albumCount: 6,
            description: '华语流行歌手，音乐风格独特，代表作《烟火里的尘埃》《齐天》等。'
        }
    ],

    user: {
        id: 1,
        username: '音乐爱好者',
        avatar: 'https://picsum.photos/200/200?random=401',
        level: 12,
        vip: true,
        createTime: '2022-06-15',
        stats: {
            listenSongs: 5682,
            createPlaylists: 15,
            collectPlaylists: 89,
            follow: 256,
            fans: 128
        },
        recentPlay: [1, 3, 5, 2, 4, 7, 9],
        favoriteSongs: [1, 4, 6, 8, 9, 10],
        myPlaylists: [1, 2, 6]
    },

    notifications: [
        {
            id: 1,
            type: 'comment',
            title: '新评论',
            content: '用户"音乐小白"评论了你的歌单「那些治愈心灵的纯音乐精选」：歌单太棒了！',
            time: '2024-04-25 10:30',
            read: false
        },
        {
            id: 2,
            type: 'like',
            title: '新点赞',
            content: '你的评论获得了5个赞',
            time: '2024-04-25 09:15',
            read: false
        },
        {
            id: 3,
            type: 'follow',
            title: '新关注',
            content: '用户"流行音乐迷"关注了你',
            time: '2024-04-24 20:45',
            read: true
        },
        {
            id: 4,
            type: 'system',
            title: '系统通知',
            content: '恭喜你！你的听歌等级已提升至Lv.12',
            time: '2024-04-24 15:20',
            read: true
        },
        {
            id: 5,
            type: 'activity',
            title: '活动通知',
            content: '年度听歌报告已生成，快来查看你的音乐年度总结！',
            time: '2024-04-23 12:00',
            read: true
        }
    ],

    comments: {
        hot: [
            {
                id: 1,
                songId: 1,
                user: {
                    name: '音乐评论家',
                    avatar: 'https://picsum.photos/80/80?random=501'
                },
                content: '周杰伦的《晴天》是华语流行音乐的经典之作。前奏的吉他声一响起，就能勾起无数人的青春回忆。歌词描述了青涩的校园爱情，旋律优美动人，百听不厌。',
                likeCount: 12568,
                time: '2024-03-15',
                isLiked: false,
                replies: [
                    {
                        id: 101,
                        user: {
                            name: '青春回忆',
                            avatar: 'https://picsum.photos/80/80?random=502'
                        },
                        content: '说得太对了！每次听到这首歌都会想起高中时光',
                        likeCount: 256,
                        time: '2024-03-16',
                        replyTo: '音乐评论家'
                    }
                ]
            },
            {
                id: 2,
                songId: 1,
                user: {
                    name: '周杰伦粉丝',
                    avatar: 'https://picsum.photos/80/80?random=503'
                },
                content: '从前从前，有个人爱你很久...这句歌词真的太戳心了。周杰伦的歌陪伴了我整个青春，从《七里香》到《稻香》，每一首都是满满的回忆。',
                likeCount: 8923,
                time: '2024-03-20',
                isLiked: false,
                replies: []
            },
            {
                id: 3,
                songId: 3,
                user: {
                    name: '游戏爱好者',
                    avatar: 'https://picsum.photos/80/80?random=504'
                },
                content: '《孤勇者》真的太燃了！每次听到这首歌都能感受到那种不屈服于命运的力量。陈奕迅的演唱也非常到位，把那种孤独又坚强的情感表达得淋漓尽致。',
                likeCount: 15689,
                time: '2024-02-28',
                isLiked: false,
                replies: []
            }
        ],
        newest: [
            {
                id: 4,
                songId: 1,
                user: {
                    name: '新手听众',
                    avatar: 'https://picsum.photos/80/80?random=505'
                },
                content: '第一次听这首歌，旋律真的太美了！',
                likeCount: 12,
                time: '10分钟前',
                isLiked: false,
                replies: []
            },
            {
                id: 5,
                songId: 1,
                user: {
                    name: '深夜听歌',
                    avatar: 'https://picsum.photos/80/80?random=506'
                },
                content: '深夜听这首歌，莫名的伤感涌上心头...',
                likeCount: 56,
                time: '30分钟前',
                isLiked: false,
                replies: []
            }
        ]
    },

    rankLists: {
        hot: [
            { songId: 3, rank: 1, change: 'up', playCount: 5682000 },
            { songId: 9, rank: 2, change: 'down', playCount: 4568000 },
            { songId: 1, rank: 3, change: 'same', playCount: 3852000 },
            { songId: 10, rank: 4, change: 'up', playCount: 2985000 },
            { songId: 7, rank: 5, change: 'up', playCount: 2568000 },
            { songId: 4, rank: 6, change: 'down', playCount: 2156000 },
            { songId: 8, rank: 7, change: 'new', playCount: 1852000 },
            { songId: 2, rank: 8, change: 'down', playCount: 1568000 },
            { songId: 5, rank: 9, change: 'up', playCount: 1256000 },
            { songId: 6, rank: 10, change: 'down', playCount: 985000 }
        ],
        new: [
            { songId: 9, rank: 1, change: 'new', playCount: 856000 },
            { songId: 10, rank: 2, change: 'new', playCount: 752000 },
            { songId: 3, rank: 3, change: 'down', playCount: 658000 },
            { songId: 7, rank: 4, change: 'new', playCount: 556000 },
            { songId: 8, rank: 5, change: 'new', playCount: 452000 },
            { songId: 1, rank: 6, change: 'down', playCount: 358000 },
            { songId: 2, rank: 7, change: 'new', playCount: 256000 },
            { songId: 4, rank: 8, change: 'down', playCount: 152000 },
            { songId: 5, rank: 9, change: 'new', playCount: 86000 },
            { songId: 6, rank: 10, change: 'down', playCount: 52000 }
        ],
        original: [
            { songId: 1, rank: 1, change: 'same', playCount: 3568000 },
            { songId: 7, rank: 2, change: 'up', playCount: 2985000 },
            { songId: 8, rank: 3, change: 'up', playCount: 2568000 },
            { songId: 6, rank: 4, change: 'down', playCount: 2156000 },
            { songId: 4, rank: 5, change: 'same', playCount: 1852000 }
        ]
    },

    getSongById(id) {
        return this.songs.find(song => song.id === id);
    },

    getPlaylistById(id) {
        return this.playlists.find(playlist => playlist.id === id);
    },

    getPlaylistSongs(playlistId) {
        const playlist = this.getPlaylistById(playlistId);
        if (!playlist) return [];
        return playlist.songs.map(id => this.getSongById(id)).filter(Boolean);
    },

    getSingerById(id) {
        return this.singers.find(singer => singer.id === id);
    },

    getUnreadNotifications() {
        return this.notifications.filter(n => !n.read);
    },

    getSongComments(songId, type = 'hot') {
        if (type === 'hot') {
            return this.comments.hot.filter(c => c.songId === songId);
        }
        return this.comments.newest.filter(c => c.songId === songId);
    },

    getFavoriteSongs() {
        return this.user.favoriteSongs.map(id => this.getSongById(id)).filter(Boolean);
    },

    getRecentPlaySongs() {
        return this.user.recentPlay.map(id => this.getSongById(id)).filter(Boolean);
    },

    getDailyRecommendSongs() {
        const dailyPlaylist = this.playlists.find(p => p.isDaily);
        if (dailyPlaylist) {
            return this.getPlaylistSongs(dailyPlaylist.id);
        }
        return this.songs.slice(0, 10);
    },

    getRankList(type = 'hot') {
        const rankList = this.rankLists[type] || [];
        return rankList.map(item => ({
            ...item,
            song: this.getSongById(item.songId)
        }));
    },

    isFavoriteSong(songId) {
        return this.user.favoriteSongs.includes(songId);
    },

    toggleFavoriteSong(songId) {
        const index = this.user.favoriteSongs.indexOf(songId);
        if (index > -1) {
            this.user.favoriteSongs.splice(index, 1);
            return false;
        } else {
            this.user.favoriteSongs.unshift(songId);
            return true;
        }
    },

    addToRecentPlay(songId) {
        const index = this.user.recentPlay.indexOf(songId);
        if (index > -1) {
            this.user.recentPlay.splice(index, 1);
        }
        this.user.recentPlay.unshift(songId);
        if (this.user.recentPlay.length > 20) {
            this.user.recentPlay.pop();
        }
    },

    formatPlayCount(count) {
        if (count >= 100000000) {
            return (count / 100000000).toFixed(1) + '亿';
        } else if (count >= 10000) {
            return (count / 10000).toFixed(1) + '万';
        }
        return count.toString();
    },

    formatDuration(seconds) {
        const min = Math.floor(seconds / 60);
        const sec = seconds % 60;
        return `${min}:${sec.toString().padStart(2, '0')}`;
    },

    getRankChangeIcon(change) {
        switch (change) {
            case 'up':
                return 'fa-arrow-up';
            case 'down':
                return 'fa-arrow-down';
            case 'new':
                return 'fa-certificate';
            default:
                return 'fa-minus';
        }
    },

    getRankChangeColor(change) {
        switch (change) {
            case 'up':
                return '#52c41a';
            case 'down':
                return '#ff4d4f';
            case 'new':
                return '#faad14';
            default:
                return '#999';
        }
    }
};
