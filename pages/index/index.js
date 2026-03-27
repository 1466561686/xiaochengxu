Page({
  data: {
    activeTab: 0,
    currentTime: '00:00',
    checkInTime: '',
    checkOutTime: '',
    timer: null
  },

  onLoad() {
    this.updateTime()
    this.startTimer()
    this.loadTodayStatus()
  },

  onUnload() {
    if (this.data.timer) {
      clearInterval(this.data.timer)
    }
  },

  onHide() {
    if (this.data.timer) {
      clearInterval(this.data.timer)
    }
  },

  onShow() {
    this.startTimer()
    this.loadTodayStatus()
  },

  startTimer() {
    if (this.data.timer) {
      clearInterval(this.data.timer)
    }
    const timer = setInterval(() => {
      this.updateTime()
    }, 1000)
    this.setData({ timer: timer })
  },

  updateTime() {
    const now = new Date()
    const h = now.getHours().toString().padStart(2, '0')
    const m = now.getMinutes().toString().padStart(2, '0')
    const timeStr = `${h}:${m}`
    this.setData({
      currentTime: timeStr
    })
  },

  formatDate(date) {
    const y = date.getFullYear()
    const m = (date.getMonth() + 1).toString().padStart(2, '0')
    const d = date.getDate().toString().padStart(2, '0')
    return `${y}-${m}-${d}`
  },

  loadTodayStatus() {
    const today = this.formatDate(new Date())
    try {
      const records = wx.getStorageSync('checkRecords') || []
      const todayRecord = records.find(r => r.date === today)
      if (todayRecord) {
        this.setData({
          checkInTime: todayRecord.checkInTime || '',
          checkOutTime: todayRecord.checkOutTime || ''
        })
      } else {
        this.setData({
          checkInTime: '',
          checkOutTime: ''
        })
      }
    } catch (e) {
      console.error(e)
    }
  },

  switchTab(e) {
    const index = parseInt(e.currentTarget.dataset.index)
    this.setData({
      activeTab: index
    })
  },

  doCheckIn() {
    const today = this.formatDate(new Date())
    const now = new Date()
    const h = now.getHours().toString().padStart(2, '0')
    const m = now.getMinutes().toString().padStart(2, '0')
    const timeStr = `${h}:${m}`
    
    try {
      const records = wx.getStorageSync('checkRecords') || []
      const todayRecord = records.find(r => r.date === today)
      
      if (todayRecord && todayRecord.checkInTime) {
        wx.showToast({ title: '今日已签到', icon: 'none' })
        return
      }

      const newRecord = {
        id: Date.now(),
        date: today,
        checkInTime: timeStr,
        checkOutTime: ''
      }

      if (todayRecord) {
        todayRecord.checkInTime = timeStr
      } else {
        records.unshift(newRecord)
      }

      wx.setStorageSync('checkRecords', records)
      wx.showToast({ title: '打卡成功', icon: 'success' })
      this.loadTodayStatus()
    } catch (e) {
      console.error(e)
      wx.showToast({ title: '操作失败', icon: 'none' })
    }
  },

  doCheckOut() {
    const today = this.formatDate(new Date())
    const now = new Date()
    const h = now.getHours().toString().padStart(2, '0')
    const m = now.getMinutes().toString().padStart(2, '0')
    const timeStr = `${h}:${m}`
    
    try {
      const records = wx.getStorageSync('checkRecords') || []
      const todayRecord = records.find(r => r.date === today)
      
      if (!todayRecord || !todayRecord.checkInTime) {
        wx.showToast({ title: '请先签到', icon: 'none' })
        return
      }

      if (todayRecord.checkOutTime) {
        wx.showToast({ title: '今日已签退', icon: 'none' })
        return
      }

      todayRecord.checkOutTime = timeStr
      wx.setStorageSync('checkRecords', records)
      wx.showToast({ title: '打卡成功', icon: 'success' })
      this.loadTodayStatus()
    } catch (e) {
      console.error(e)
      wx.showToast({ title: '操作失败', icon: 'none' })
    }
  }
})
