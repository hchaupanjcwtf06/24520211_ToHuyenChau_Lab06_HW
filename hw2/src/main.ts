// Bootstrap process; task 02 installs the MCP stdio endpoint.
process.stderr.write('HW02 dev toolkit starting\n');
process.stdin.resume();
process.stdin.on('end', () => { process.stderr.write('HW02 stopped\n'); });
