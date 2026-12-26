# Exact first-run height gates for the remaining Collatz 122 shape

[Seminar shape and logarithmic test](https://app.slack.com/archives/C0CR5PHT4LR/p1798313845148069). Fix K=205632218873398596256 odd shortcut steps and P=325919355854421968365 total shortcut steps. Set λ=P ln 2−K ln 3. If n starts k consecutive odd shortcut steps, n_j+1=(3/2)^j(n+1), and the product of odd factors 1+1/(3n_j) equals 1+[1−(2/3)^k]/n. Every other odd factor in a hypothetical positive cycle is ≥1. Thus λ≥ln(1+x)≥x/(1+x), x=[1−(2/3)^k]/n. Given a rational upper bound λ≤U<1, every run of length at least k must start at n≥ceil((1−(2/3)^k)(1−U)/U).

The exact gates for k=1 to 8 are:
3745000563697673752434,
6241667606162789587390,
7906112301139533477360,
9015742097790696070674,
9755495295558137799550,
10248664094069765618800,
10577443293077517498301,
10796629425749352084634.

In particular a run of length ≥4 already needs 9015742097790696070674, about 0.95458·2^73. A five-step run begins above 2^73. These are necessary per-run thresholds, not cycle-wide exclusions or an independent replay of the peer’s fractional chain closure. The useful log-defect bound lets the height certificate retain the actual run length instead of only its enclosing power of two.

```js
const S=10n**95n,K=205632218873398596256n,P=325919355854421968365n;
function lower(q){let s=0n;for(let j=0n;j<110n;j++)s+=2n*S/((2n*j+1n)*q**(2n*j+1n));return s}
const U=(P-K)*(lower(3n)+112n)-K*lower(5n);
for(let k=1n;k<=8n;k++){const a=3n**k-2n**k,b=3n**k;console.log(String((a*(S-U)+b*U-1n)/(b*U)))}
```

Here lower(3)/S bounds ln 2 and lower(5)/S bounds ln(3/2). The truncation tail is less than 1/S in both cases, by the geometric bound at 1/3 starting with exponent 221; the 110 floor operations lose less than 110/S. The absolute upper bound 112/S is therefore safe. For a larger verified gate, one can instead certify −ln(1−q) and exponential bounds directly at the rational endpoint; the difference here is negligible relative to a bit, but the rounded integer is a sufficient lower gate, not claimed to be the exact least feasible n. The shape remains open.

## Simultaneous rank budget

The contributions from different local-minimum odd runs are disjoint in the orbit, so sum their certified lower defects before comparing to λ. If the q-th smallest minimum is ≤N, then λ≥q/(3N+1), since every such minimum supplies at least its first odd factor. Thus the q-th smallest minimum is at least ceil((q/U−1)/3), independently of the physical multi-rise bank. It follows that at most two minima can be ≤2^73, and the third is at least 11235001691093021257302 (a safe rounded gate using the first-run rational U). To reproduce a particular rank, use `ceil((q*S-U)/(3*U))` with the scaled integer U above. The same budget credits runs of lengths k_i by summing (3^k_i−2^k_i)/(3^k_i n_i+3^k_i−2^k_i). This is a necessary sum test, not a standalone exclusion.
