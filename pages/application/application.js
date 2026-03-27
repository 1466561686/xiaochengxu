Page({
  data: {
    applications: [
      { icon: '📅', label: '请假（3天以下）' },
      { icon: '📅', label: '请假（3天以上）' },
      { icon: '✈️', label: '出差' },
      { icon: '🚗', label: '外出' },
      { icon: '📍', label: '打卡补卡' }
    ]
  },

  handleApply(e) {
    const index = e.currentTarget.dataset.index
    const app = this.data.applications[index]
    wx.showToast({
      title: `${app.label}功能开发中`,
      icon: 'none'
    })
  },

  viewRecords() {
    wx.showToast({
      title: '申请记录功能开发中',
      icon: 'none'
    })
  }
})
