import os
from dotenv import load_dotenv
load_dotenv()  # 加载环境变量
from openai import OpenAI
client = OpenAI(
    api_key=os.environ.get('DEEPSEEK_API_KEY'),
    base_url="https://api.deepseek.com"
)
# 调用 DeepSeek API 并启用流式响应
stream = client.chat.completions.create(
    model="deepseek-chat",
    messages=[
        {"role": "system", "content": "You are a helpful assistant"},
        {"role": "user", "content": "对此，我们该怎么办？"}
    ],
    stream=True  # 启用流式响应
)
# 逐块处理流式响应内容
for chunk in stream:
    if chunk.choices[0].delta.content is not None:
        print(chunk.choices[0].delta.content, end="", flush=True)