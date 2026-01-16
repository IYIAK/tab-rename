#!/usr/bin/env python3
"""
图标生成脚本 - 生成PNG格式的插件图标

要求:
- pip install Pillow

运行:
python generate-icons-py.py

图标设计:
- 蓝色圆角矩形背景
- 白色标签页形状（带左侧突出部分）
- 浅蓝色文本编辑框（带光标）
- 橙色铅笔图标（45度旋转）
"""

from PIL import Image, ImageDraw, ImageFont
import os

def generate_icon(size):
    """生成指定尺寸的图标"""
    
    img = Image.new('RGB', (size, size), '#1a73e8')
    draw = ImageDraw.Draw(img)
    
    radius = int(size * 0.15)
    
    # 绘制圆角矩形背景（已在创建时设置）
    
    # 标签页参数
    tab_x = int(size * 0.15)
    tab_y = int(size * 0.4)
    tab_width = int(size * 0.7)
    tab_height = int(size * 0.35)
    
    # 绘制标签页主体（白色）
    tab_points = [
        (tab_x, tab_y),
        (tab_x + int(size * 0.07), int(size * 0.35)),
        (tab_x + int(size * 0.2), int(size * 0.35)),
        (tab_x + tab_width, int(size * 0.35)),
        (tab_x + tab_width, tab_y + tab_height),
        (tab_x, tab_y + tab_height)
    ]
    draw.polygon(tab_points, fill='#ffffff')
    
    # 绘制标签页左侧突出部分（浅蓝色）
    tab_left_points = [
        (tab_x, tab_y),
        (tab_x + int(size * 0.07), int(size * 0.35)),
        (tab_x + int(size * 0.2), int(size * 0.35)),
        (tab_x + int(size * 0.2), tab_y)
    ]
    draw.polygon(tab_left_points, fill='#e8f0fe')
    
    # 文本编辑框参数
    input_x = int(size * 0.28)
    input_y = int(size * 0.48)
    input_width = int(size * 0.44)
    input_height = int(size * 0.15)
    input_radius = max(1, int(size / 30))
    
    # 绘制编辑框（浅蓝色背景 + 蓝色边框）
    draw.rounded_rectangle(
        [input_x, input_y, input_x + input_width, input_y + input_height],
        radius=input_radius,
        fill='#e8f0fe',
        outline='#1a73e8',
        width=max(1, int(size / 30))
    )
    
    # 绘制文本光标（蓝色竖线）
    cursor_x = input_x + int(input_width * 0.68)
    cursor_top = input_y + int(input_height * 0.13)
    cursor_bottom = input_y + int(input_height * 0.87)
    draw.line(
        [(cursor_x, cursor_top), (cursor_x, cursor_bottom)],
        fill='#1a73e8',
        width=max(1, int(size / 50))
    )
    
    # 铅笔参数
    pencil_width = int(size / 14)
    pencil_height = int(size / 6)
    pencil_center_x = int(size * 0.76)
    pencil_center_y = int(size * 0.52)
    
    # 旋转铅笔45度并绘制
    import math
    angle = math.radians(45)
    cos_a = math.cos(angle)
    sin_a = math.sin(angle)
    
    # 铅笔主体的四个角（相对于中心）
    hw = pencil_width / 2
    hh = pencil_height / 2
    corners = [
        (-hw, -hh),
        (hw, -hh),
        (hw, hh),
        (-hw, hh)
    ]
    
    # 旋转并平移
    rotated_corners = []
    for x, y in corners:
        rx = x * cos_a - y * sin_a + pencil_center_x
        ry = x * sin_a + y * cos_a + pencil_center_y
        rotated_corners.append((rx, ry))
    
    # 绘制铅笔主体（橙色）
    draw.polygon(rotated_corners, fill='#ff6d00')
    
    # 绘制铅笔尖端
    tip_point = (
        pencil_center_x + hw * cos_a + hh * sin_a,
        pencil_center_y + hw * sin_a - hh * cos_a
    )
    draw.polygon([
        rotated_corners[0],
        tip_point,
        rotated_corners[1]
    ], fill='#ff8a65')
    
    # 绘制橡皮擦侧
    eraser_point = (
        pencil_center_x - hw * cos_a + hh * sin_a,
        pencil_center_y - hw * sin_a - hh * cos_a
    )
    draw.polygon([
        rotated_corners[3],
        eraser_point,
        rotated_corners[0]
    ], fill='#ffab91')
    
    return img

def main():
    """主函数"""
    sizes = [16, 32, 48, 128]
    icons_dir = 'icons'
    
    if not os.path.exists(icons_dir):
        os.makedirs(icons_dir)
    
    print('开始生成图标...\n')
    
    for size in sizes:
        try:
            icon = generate_icon(size)
            filename = os.path.join(icons_dir, f'icon{size}.png')
            icon.save(filename, 'PNG')
            print(f'✓ 已生成: {filename} ({size}×{size})')
        except Exception as e:
            print(f'✗ 生成失败 icon{size}.png: {e}')
    
    print('\n所有图标生成完成！')
    print('\n现在请更新 manifest.json 中的图标引用：')
    print('将所有 .svg 改为 .png')

if __name__ == '__main__':
    try:
        main()
    except ImportError:
        print('错误: 缺少 Pillow 库')
        print('请运行: pip install Pillow')
    except Exception as e:
        print(f'错误: {e}')