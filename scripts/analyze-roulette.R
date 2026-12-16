# Xibei Stories｜用 R 模擬轉盤的抽樣機率
#
# 這是離線統計練習工具，不是網站的抽樣引擎。
# 執行：Rscript scripts/analyze-roulette.R
# 可選：Rscript scripts/analyze-roulette.R 12000
#
# 本程式只使用 base R，不須額外安裝 R 套件。
# 系統抽樣為規劃中的第三種模式，目前尚未整合進網頁。
#
args <- commandArgs(trailingOnly = TRUE)
trials <- if (length(args) > 0L) suppressWarnings(as.integer(args[[1L]])) else 12000L
if (length(trials) != 1L || is.na(trials) || trials < 100L) {
  stop("模擬次數必須是至少 100 的正整數，例如：Rscript scripts/analyze-roulette.R 12000")
}

districts <- c(
  "下營", "鹽水", "新營", "後壁", "柳營", "白河",
  "東山", "學甲", "北門", "將軍", "官田", "麻豆", "西港", "六甲", "佳里", "七股"
)
N <- length(districts)
set.seed(720) # 固定種子，讓每次執行的模擬結果可重現。

# 1. 放回抽樣：每次都從全部 N 區均勻抽出一區。
with_replacement <- replicate(trials, sample.int(N, size = 1L))
with_prob <- tabulate(with_replacement, nbins = N) / trials

# 2. 不放回抽樣：每輪先洗牌，觀察該輪第一次抽中哪一區。
# 每個完整輪次所有行政區都出現一次，因此不能拿「整輪統計」
# 判斷它是否隨機；第一抽的模擬頻率較容易理解。
first_without_replacement <- replicate(
  trials, sample.int(N, size = N, replace = FALSE)[[1L]]
)
without_first_prob <- tabulate(first_without_replacement, nbins = N) / trials

# 3. 系統抽樣（規劃中）：固定名單，從隨機起點每隔 k 個位置選一區。
# 這裡只演示整除情形（16 區選 4 區）。不整除需要另外設計規則。
n <- 4L
stopifnot(N %% n == 0L)
k <- N %/% n
systematic <- replicate(trials, {
  start <- sample.int(k, size = 1L)
  seq.int(from = start, by = k, length.out = n)
})
# 每輪會抽出 n 區；以下是「指定行政區被納入該輪」的機率，
# 和前兩欄「指定行政區在單次抽選被選中」的機率概念不同。
systematic_inclusion <- tabulate(as.vector(systematic), nbins = N) / trials

results <- data.frame(
  district = districts,
  with_replacement_first_draw = round(with_prob, 4),
  without_replacement_first_draw = round(without_first_prob, 4),
  systematic_inclusion_probability = round(systematic_inclusion, 4),
  stringsAsFactors = FALSE
)
cat("Xibei Stories｜R 抽樣模擬（", trials, " 次）\n", sep = "")
cat("放回／不放回：第一抽選中指定行政區的理論機率 = 1/16 = ",
    round(100 / N, 2), "%\n", sep = "")
cat("系統抽樣：16 區選 4 區，間隔 k=4，指定區被納入樣本的理論機率 = 4/16 = ",
    round(100 * n / N, 2), "%\n\n", sep = "")
print(results, row.names = FALSE)

example_start <- 2L
example_selection <- seq.int(from = example_start, by = k, length.out = n)
cat("\n系統抽樣例子：起點 2，位置 ",
    paste(example_selection, collapse = ", "), "\n", sep = "")
cat("對應行政區：", paste(districts[example_selection], collapse = "、"), "\n", sep = "")
cat("\n注意：機率模擬的波動正常；系統抽樣結果受到名單排序影響。\n")
