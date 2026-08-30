// 页面滚动锁定：引用计数，允许多个弹层同时打开时叠加锁定，
// 只有最后一个弹层关闭时才真正解锁。
let lockCount = 0
let previousOverflow = ''
let previousScrollY = 0

function lock(): void {
  const { body } = document
  previousOverflow = body.style.overflow
  previousScrollY = window.scrollY
  body.style.overflow = 'hidden'
}

function unlock(): void {
  const { body } = document
  body.style.overflow = previousOverflow
  // 恢复锁定期间的滚动位置（iOS 某些场景下解锁后会偏移）
  if (previousScrollY) {
    window.scrollTo(0, previousScrollY)
  }
}

/** 增加一次滚动锁定（计数 +1，首次生效） */
export function lockPageScroll(): void {
  if (lockCount === 0) {
    lock()
  }
  lockCount += 1
}

/** 减少一次滚动锁定（计数 -1，归零时解锁） */
export function unlockPageScroll(): void {
  if (lockCount === 0) {
    return
  }
  lockCount -= 1
  if (lockCount === 0) {
    unlock()
  }
}
