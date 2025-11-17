import os
from dotenv import load_dotenv
load_dotenv()  # 加载环境变量
from openai import OpenAI
client = OpenAI(# 创建一个能和 DeepSeek API 通信的客户端实例
    api_key=os.environ.get('DEEPSEEK_API_KEY'),
    base_url="https://api.deepseek.com"
)
# 调用 DeepSeek API 并启用流式响应
stream = client.chat.completions.create(
    model="deepseek-chat",
    messages=[
        {"role": "system", "content": "You are a helpful assistant"},
        {"role": "user", "content": "青岛是哪个省的城市？"},
        {"role": "assistant", "content": "青岛是中国山东省的一个沿海城市。"},  # 上下文信息,指代前面的对话
        {"role": "user","content":"它的自然风光怎么样？"}, # 用户的新问题
    ],
    stream=True,  # 启用流式响应
    temperature=1.7 # 温度值，控制生成文本的随机性，范围是0到2，默认值是1.0，值越高，生成的文本越随机
)
# 逐块处理流式响应内容
for chunk in stream:
    if chunk.choices[0].delta.content is not None:
        print(chunk.choices[0].delta.content, end="", flush=True)