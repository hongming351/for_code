document.getElementById('clickMe').addEventListener('click', function() {
    const messages = [
        "GitLab 太棒了！",
        "VS Code 很好用！",
        "Git 让协作变得简单",
        "自动化部署很酷"
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    document.getElementById('message').textContent = randomMessage;
});
// 添加到文件末尾
document.getElementById('toggleMode').addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    this.textContent = document.body.classList.contains('dark-mode') 
        ? '☀️ 浅色模式' 
        : '🌙 深色模式';
});