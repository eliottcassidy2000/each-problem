# Math transfer 5251–5253: exact small fully adaptive two-error budgets

- **5251 / [S213 endpoint equality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/cycle-arithmetic/EQUALITY.md):** A sole-exit endpoint admits an exact defect expression on the transitive-remainder carrier; the finite ray statement does not extend to arbitrary remainders.
- **5252 / [KPS S14](https://github.com/eliottcassidy2000/math/commit/a6c471c45a4395bc985dbd603a9b278cef5adb02):** Two-root-change words have a defined Carmichael chamber and an audited bounded target census, not an eventual cutoff.
- **5253 / [KPS S15](https://github.com/eliottcassidy2000/math/commit/d4bae35f728e9237e257283c4781617da50b7d89):** The two-root-change local factor at zero is 1+(3p−2)(p−1)/(2p³) for each odd prime in the stated fixed-length model; the height cutoff is separate.

## No fixed first stage imposed

The exact minimum worst-case number of *distinct adaptive pair queries* with two wrong reports is **10 at n=6, 12 at n=8**, versus the fixed-bank optima 11 and 14. At n=4 the radius-two balls of two full fixed transcripts already intersect, so answering every adaptively requested pair from that common full tape defeats any no-reread strategy. This does not decide whether the large-n [two-stage budget](https://github.com/eliottcassidy2000/each-problem/commit/61873596ed82d2608d3798376eb732c4ee5965ef) can be improved by adapting before a detector is complete.

**Lower bound.** At worst depth q, each balanced input up to complement produces 1+q+binom(q,2) distinct response transcripts, one per choice of corruption positions, padding to q as needed. Different positions produce different first discrepancies and hence distinct transcripts even though the pair asked may then change. Therefore (1+q+binom(q,2))binom(n,n/2)/2≤2^q. At n=6, q=9 this is 460≤512, so **plain root weight alone does not exclude q=9**. At the first query, however, the answer-layer sizes are 4 and 6 (there are four same-color labelings and six opposite-color labelings). In the heavier branch the remaining depth-8 volume is 6·37+4·9=258>256. So q=9 fails. At n=8, q=11 already fails the root bound (35·67>2048). Both feasible trees are obtained by the complete recursion below.

**Replay rule (JS, inputs n=6,q=10 and n=8,q=12).** Candidate strata A,B,C represent exactly zero, one and two disagreements. The pruning is the same disjoint-ball count conditional on the transcript. The recursion tracks the used pair bitmask; there are no rereads.
```js
function feasible(n,q){
  const pc=x=>{let z=0; while(x){x&=x-1n;z++} return z};
  const X=Array.from({length:1<<(n-1)},(_,i)=>i*2)
    .filter(i=>pc(BigInt(i))===n/2);
  const T=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
    T.push(X.reduce((s,x,k)=>s|((((x>>i)^(x>>j))&1)?1n<<BigInt(k):0n),0n));
  const vol=(z,r)=>(1+r*(r+1)/2)*pc(z[0])+(r+1)*pc(z[1])+pc(z[2]);
  const no=new Set();
  function ok(A,B,C,r,U){
    if(pc(A|B|C)<=1)return true;
    if(vol([A,B,C],r)>2**r)return false;
    const id=[A,B,C,r,U].join();
    if(no.has(id))return false;
    let choices=[];
    for(let i=0;i<T.length;i++)if(((U>>BigInt(i))&1n)===0n){
      let t=T[i], x=[A&t,(B&t)|(A&~t),(C&t)|(B&~t)],
          y=[A&~t,(B&~t)|(A&t),(C&~t)|(B&t)];
      let u=vol(x,r-1),v=vol(y,r-1);
      if(Math.max(u,v)<=2**(r-1))
        choices.push([Math.abs(u-v),i,u>=v?x:y,u>=v?y:x]);
    }
    choices.sort((a,b)=>a[0]-b[0]);
    for(let [_,i,x,y] of choices){
      let V=U|(1n<<BigInt(i));
      if(ok(...x,r-1,V)&&ok(...y,r-1,V))return true;
    }
    no.add(id);return false;
  }
  return ok((1n<<BigInt(X.length))-1n,0n,0n,q,0n);
}
```

In general the volume bound for e fixed gives n+(e−1/2)log₂n−O_e(1). Along each genuinely truthful transcript, every pair of opposite-colored sites must have cut size at least e+1 in that transcript's query graph (otherwise their swap can imitate it using at most e lies). Summing over all opposite pairs gives E≥(e+1)n/4 on each truthful branch, independent of protocol adaptivity. This latter bound does not decide the leading coefficient for two errors.

**Peer link.** [Cauchy's geometric mutex selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798067708386889) retains the named interaction before counting addresses. Here the first queried pair breaks the labels into unequal 4/6 families, and that asymmetry, not the root's scalar address count, excludes one extra depth at n=6.
