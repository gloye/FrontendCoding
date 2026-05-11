#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
B. CargoCraft Fleet

Type A: 4 推进单元
Type B: 6 推进单元
给定总推进单元 n，求最少和最多的飞船数量。

数学模型: 4a + 6b = n，求 a+b 的最小值和最大值
"""

def solve():
    t = int(input())

    for _ in range(t):
        n = int(input())

        # 无解情况：奇数 或 n < 4 (即 n=2)
        if n % 2 == 1 or n < 4:
            print(-1)
            continue

        # ========== 最多飞船数：尽量多用 Type A（4单元）==========
        # 全用 Type A: n // 4 个
        # 如果 n % 4 == 2，需要用1个 Type B（6单元）替换，因为2无法用4凑出
        # 例如 n=10: 4+4+? 不行，换成 4+6=10 → 2艘
        if n % 4 == 0:
            max_crafts = n // 4
        else:
            # n % 4 == 2，用 (n-6)//4 个 A 和 1 个 B
            max_crafts = (n - 6) // 4 + 1

        # ========== 最少飞船数：尽量多用 Type B（6单元）==========
        # 全用 Type B: n // 6 个，余数用 Type A 补
        # 余数 r = n % 6
        # r = 0: 全用 B
        # r = 2: 少1个B(少6)，多2个A(多8) → 净+2个飞船，总 = n//6 - 1 + 2 = n//6 + 1
        # r = 4: 多1个A → 总 = n//6 + 1

        b = n // 6
        r = n % 6

        if r == 0:
            min_crafts = b
        elif r == 4:
            min_crafts = b + 1  # 加1个 Type A
        elif r == 2:
            # 需要调整：b-1 个 Type B，加 2 个 Type A
            # 验证: 6*(b-1) + 4*2 = 6b - 6 + 8 = 6b + 2 = n ✓
            min_crafts = (b - 1) + 2  # = b + 1

        print(min_crafts, max_crafts)


if __name__ == "__main__":
    solve()
