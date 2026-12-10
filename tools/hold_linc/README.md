# LINC 暫存（12/10 第 60 到 62 批）

LINC Videos 的客人角色可能是新移民演的，口音沒人聽過，等 Willy 決定。這裡的檔案不會被 clips_b01.py 讀到。

- fill53.txt、fill54.txt、fill55.txt：原本的 tools/clips_raw_fill53–55.txt，12 支，整行連提示都在（54 課的 6z-9M5Xfz0A 已改放 69 課）。
- clips_b01-first-order.diff：4424249 到 09627c5 的 FIRST、ORDER 改動（a 邊是 4424249，b 邊是放回時要用的內容）：FIRST 13 改成 _NXqTqZLl90、57 改成 _ozdL-M66x4；ORDER 11、13、14、55、57、69。

放回：把三個 txt 移回 tools/clips_raw_fillNN.txt，再 `git apply tools/hold_linc/clips_b01-first-order.diff`。
