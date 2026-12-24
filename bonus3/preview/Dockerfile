FROM node:24-alpine
WORKDIR /preview
COPY --chown=node:node server.mjs index.html preview.js style.css favicon.svg ./
USER node
EXPOSE 4188
HEALTHCHECK --interval=5s --timeout=3s --retries=10 CMD node -e "fetch('http://127.0.0.1:4188/health').then(r=>{if(!r.ok)process.exit(1)}).catch(()=>process.exit(1))"
CMD ["node","--input-type=module","-e","import('./server.mjs').then(({previewServer})=>previewServer().listen(4188,'0.0.0.0'))"]
