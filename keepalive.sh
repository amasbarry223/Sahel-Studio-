#!/bin/bash
cd /home/z/my-project
while true; do
  if ! curl -s -o /dev/null -w "%{http_code}" --max-time 3 http://localhost:3000/ 2>/dev/null | grep -q "200"; then
    echo "[$(date)] Server not responding, restarting..." >> /home/z/my-project/dev.log
    lsof -ti:3000 | xargs kill -9 2>/dev/null
    sleep 2
    bun run dev >> /home/z/my-project/dev.log 2>&1 &
    sleep 10
  fi
  sleep 5
done
