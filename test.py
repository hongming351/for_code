import os
import re
import json
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

def find_product(sql_query):
    """根据SQL查询查找产品信息"""
    # 模拟的产品数据
    products = [
        {"name": "pen", "color": "blue", "price": 1.99},
        {"name": "pen", "color": "red", "price": 3.49},
        {"name": "pen", "color": "blue", "price": 4.25},
        {"name": "pencil", "color": "yellow", "price": 0.99},
        {"name": "notebook", "color": "white", "price": 2.50}
    ]
    
    print(f"解析SQL查询: {sql_query}")  # 调试信息
    
    # 增强的SQL解析
    filters = {}
    
    try:
        # 提取WHERE子句（不区分大小写）
        where_match = re.search(r'WHERE\s+(.+)', sql_query, re.IGNORECASE)
        if where_match:
            conditions_str = where_match.group(1)
            # 支持 AND 和 OR 分割
            conditions = re.split(r'\s+AND\s+', conditions_str, flags=re.IGNORECASE)
            
            for cond in conditions:
                cond = cond.strip()
                # 支持多种操作符
                if ' < ' in cond:
                    key, value = cond.split(' < ')
                    key = key.strip().lower()
                    # 处理可能的表名前缀，如 products.price -> price
                    if '.' in key:
                        key = key.split('.')[1]
                    filters[key] = ('<', float(value.strip()))
                elif ' > ' in cond:
                    key, value = cond.split(' > ')
                    key = key.strip().lower()
                    if '.' in key:
                        key = key.split('.')[1]
                    filters[key] = ('>', float(value.strip()))
                elif ' = ' in cond:
                    key, value = cond.split(' = ')
                    key = key.strip().lower()
                    if '.' in key:
                        key = key.split('.')[1]
                    # 去除引号
                    value = value.strip().strip("'\"")
                    filters[key] = ('=', value.lower())
                elif ' LIKE ' in cond.upper():
                    key, value = cond.split(' LIKE ', 1)
                    key = key.strip().lower()
                    if '.' in key:
                        key = key.split('.')[1]
                    value = value.strip().strip("'\"")
                    filters[key] = ('LIKE', value.lower())
        
        print(f"解析出的过滤条件: {filters}")  # 调试信息
        
        # 应用过滤
        filtered_results = []
        for product in products:
            match = True
            for key, (op, val) in filters.items():
                # 检查字段是否存在
                if key not in product:
                    print(f"警告: 字段 '{key}' 在产品数据中不存在")
                    match = False
                    break
                
                prod_val = product[key]
                
                # 类型转换和标准化
                if isinstance(val, float) and isinstance(prod_val, (int, float, str)):
                    try:
                        prod_val = float(prod_val)
                    except ValueError:
                        match = False
                        break
                elif isinstance(prod_val, str):
                    prod_val = prod_val.lower()
                
                # 操作符判断
                if op == '<' and prod_val >= val:
                    match = False
                    break
                elif op == '>' and prod_val <= val:
                    match = False
                    break
                elif op == '=' and prod_val != val:
                    match = False
                    break
                elif op == 'LIKE' and val not in str(prod_val):
                    match = False
                    break
            
            if match:
                filtered_results.append(product)
        
        return filtered_results
    
    except Exception as e:
        return f"SQL解析错误: {str(e)}"

# 改进的函数规范，明确说明可用字段
function_schema = {
    "name": "find_product",
    "description": "根据SQL查询语句查找符合条件的产品信息。产品数据包含以下字段：name（产品名称）、color（颜色）、price（价格）。注意：没有type字段，笔类产品name为'pen'。",
    "parameters": {
        "type": "object",
        "properties": {
            "sql_query": {
                "type": "string", 
                "description": "SQL查询语句，支持WHERE条件中的=, <, >, LIKE操作符。可用字段：name, color, price。示例：SELECT * FROM products WHERE price < 4 AND color = 'blue' AND name = 'pen'"
            }
        },
        "required": ["sql_query"]
    }
}

def main():
    # 初始化客户端
    client = OpenAI(
        api_key=os.environ.get('DEEPSEEK_API_KEY'),
        base_url="https://api.deepseek.com"
    )
    
    # 用户查询 - 更明确的提示
    user_query = "请帮我查找所有价格低于4美元的蓝色笔。注意：笔的产品名称是'pen'，没有type字段。"
    
    print(f"用户查询: {user_query}")
    print("正在生成响应...\n")
    
    try:
        # 改进的系统提示，明确数据结构
        system_prompt = """你是一个有帮助的助手，能够理解用户需求并生成合适的SQL查询。
产品数据表结构：
- name: 产品名称（笔的产品名称是'pen'）
- color: 颜色
- price: 价格

注意：没有type字段，请使用name字段来筛选笔类产品。"""

        # 调用 DeepSeek API
        stream = client.chat.completions.create(
            model="deepseek-chat",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_query},
            ],
            stream=True,
            temperature=0.3,  # 降低温度以获得更确定的结果
            tools=[{"type": "function", "function": function_schema}]
        )
        
        # 处理流式响应
        tool_calls = {}
        full_response = ""
        
        for chunk in stream:
            # 处理文本内容
            if chunk.choices[0].delta.content is not None:
                content = chunk.choices[0].delta.content
                print(content, end="", flush=True)
                full_response += content
            
            # 处理工具调用
            if chunk.choices[0].delta.tool_calls:
                for tool_call in chunk.choices[0].delta.tool_calls:
                    index = tool_call.index
                    if index not in tool_calls:
                        tool_calls[index] = {
                            "id": "", 
                            "function": {"name": "", "arguments": ""}
                        }
                    
                    if tool_call.id:
                        tool_calls[index]["id"] = tool_call.id
                    if tool_call.function.name:
                        tool_calls[index]["function"]["name"] = tool_call.function.name
                    if tool_call.function.arguments:
                        tool_calls[index]["function"]["arguments"] += tool_call.function.arguments
        
        # 执行工具调用
        if tool_calls:
            print("\n\n" + "="*50)
            print("执行函数调用:")
            print("="*50)
            
            for tool_call in tool_calls.values():
                if tool_call["function"]["name"] == "find_product":
                    try:
                        args = json.loads(tool_call["function"]["arguments"])
                        sql_query = args["sql_query"]
                        
                        print(f"生成的SQL查询: {sql_query}")
                        
                        # 执行查询
                        results = find_product(sql_query)
                        
                        print(f"查询结果: {json.dumps(results, ensure_ascii=False, indent=2)}")
                        
                    except json.JSONDecodeError as e:
                        print(f"参数解析错误: {e}")
                    except Exception as e:
                        print(f"查询执行错误: {e}")
    
    except Exception as e:
        print(f"API调用错误: {e}")

if __name__ == "__main__":
    main()