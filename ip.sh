#!/usr/bin/env sh

PORTAS="7681"

IP=$(ip -4 route get 1.1.1.1 2>/dev/null | awk '{for (i = 1; i <= NF; i++) if ($i == "src") print $(i + 1)}')

if [ -z "$IP" ]; then
    IP=$(ip -4 -o addr show scope global 2>/dev/null \
        | awk '$2 !~ /^(docker|br-|veth)/ {split($4, a, "/"); print a[1]; exit}')
fi

if [ -z "$IP" ]; then
    echo "Nenhum IP de rede local encontrado. A máquina está conectada?"
    exit 1
fi

echo "IP desta máquina: $IP"
echo

OUTROS=$(ip -4 -o addr show scope global 2>/dev/null \
    | awk -v ip="$IP" '$2 !~ /^(docker|br-|veth)/ {split($4, a, "/"); if (a[1] != ip) print "  " $2 ": " a[1]}')
if [ -n "$OUTROS" ]; then
    echo "Outras interfaces:"
    echo "$OUTROS"
    echo
fi

echo "Links do chat:"
for P in $PORTAS; do
    if ss -tln 2>/dev/null | grep -q ":$P "; then
        echo "  http://$IP:$P"
    else
        echo "  http://$IP:$P  (fora do ar, rode: docker compose up -d)"
    fi
done
