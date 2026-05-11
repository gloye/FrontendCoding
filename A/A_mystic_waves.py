#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
A. Mystic Waves
在 Elaria 大陆，法师 Nia 施放魔法产生 n 波能量，交替为 x 和 -x，从 x 开始。
求 n 波后的总能量。

规律：
- n 为偶数：x 和 -x 成对抵消，总和为 0
- n 为奇数：多出一个 x，总和为 x
"""

def solve():
    # 读取测试用例数量
    t = int(input())

    results = []
    for _ in range(t):
        x, n = map(int, input().split())
        # 核心逻辑：奇数输出 x，偶数输出 0
        total = x if n % 2 == 1 else 0
        results.append(total)

    # 输出结果
    for res in results:
        print(res)

if __name__ == "__main__":
    solve()
