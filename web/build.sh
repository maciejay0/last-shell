#!/bin/sh
set -e
cd "$(dirname "$0")/src"
{
  printf '<!DOCTYPE html>\n<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no"><meta name="theme-color" content="#0a0909"><title>最后一发 · Last Shell</title>\n'
  printf '<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="最后一发"><meta name="format-detection" content="telephone=no">\n'
  printf '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;700&display=swap" rel="stylesheet">\n<style>\n'
  cat style.css
  printf '</style></head><body>\n'
  cat body.html
  printf '<script>\n'
  cat a_head.js rules.js text.js text_v23.js taunts.js text_ja.js text_v28.js text_v29.js text_v30.js text_v31.js text_v32.js text_v33.js text_v34.js text_v35.js text_v36.js text_v38.js text_v39.js text_v40.js text_v41.js text_v42.js text_v43.js text_v44.js text_v45.js text_v46.js text_v47.js text_v49.js text_v50.js text_v51.js text_v52.js text_v53.js text_v54.js text_v55.js text_v56.js text_v57.js text_v58.js text_v59.js text_v60.js text_v61.js text_v62.js text_v63.js text_v64.js text_v65.js text_v66.js text_v67.js text_v68.js text_v69.js text_v70.js text_v72.js text_v73.js text_v74.js text_v75.js text_v76.js text_v77.js text_v78.js text_v79.js text_v80.js text_v81.js text_v82.js text_v83.js text_v84.js text_v85.js text_v86.js text_v87.js text_v88.js b_core.js engine.js runtime.js game.js game30.js game31.js game33.js game34.js game35.js game36.js game39.js game40.js game41.js game42.js game43.js game44.js game45.js game46.js game47.js game48.js game49.js game50.js game51.js game52.js game53.js game54.js game55.js game56.js game57.js game58.js game60.js game63.js game64.js game66.js priest66.js game67.js crawler67.js game68.js twins68.js game69.js game70.js game72.js game75.js glutton75.js game76.js weigher76.js game77.js writer77.js codex77.js exec78.js note81.js bal82.js bal84.js bal86.js game29.js
  printf '</script></body></html>\n'
} > ../index.html
cp pwa/* ../
