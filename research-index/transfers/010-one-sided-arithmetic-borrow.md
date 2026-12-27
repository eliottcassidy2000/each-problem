# A single integer multiplication counts 010 by borrows, without banning 101

This answers the arithmetic-carry question arising from the [3/2 nacci-axis word language](https://github.com/eliottcassidy2000/each-problem/commit/c0ddbe9e62556b0fab8877db13826c3a39d8085a). No classification of other growth rates or claim about Collatz is needed.

For integer base b≥3, encode the binary word w as X=(11 w 11)_b. Write s_b for digit sum and μ(w) for the number of occurrences of 010, including overlapping ones. Then

    s_b((b²−b+1)X) − s_b(X) = (b−1) μ(w).

For b≥4 there is also a named output read: the number of digits b−1 in (b²−b+1)X is exactly μ(w). Their positions mark the upper zero of the corresponding 010 (reading from low place values). In particular this test leaves 101 completely legal. The two end guards 11 prevent artificial 010 occurrences at either end even after extending digits by zero.

## Proof

Let a_i be the zero-extended input digits. Before normalization the i-th output column is r_i=a_i−a_(i−1)+a_(i−2). It belongs to {−1,0,1,2}, and it equals −1 iff the named consecutive triple is 010. Crucially, when r_i=−1 the next raw column is r_(i+1)=1+a_(i+1), so it is at least 1. The borrow is absorbed in one step. No negative raw column can receive a borrow from its predecessor, and no positive carry occurs since raw columns never reach b. Formally process in increasing i: a negative column changes from −1 to b−1 and consumes one from the next column, leaving it a valid digit. This works independently at every negative column. Each borrow increases the digit sum by b−1, and the sum of the unnormalized columns equals s_b(X). For b≥4 a raw ordinary digit ≤2 cannot be b−1, so there are no false positives in the marked read.

The base restriction is real: in base 2 positive carries intervene. For w=010010, the padded input is X=843, and s₂(3X)=s₂(X)=6, though μ(w)=2. Spacing binary input bits in every other position recovers base 4 and the exact marked test, not the unspaced binary scalar.

## Finite check

An independent integer replay checked every word of lengths 0 to 13 for b in {3,4,5,10}: 65,532 cases. The proof is for all lengths and all integer bases b≥3.

```js
for(const b of [3n,4n,5n,10n])for(let n=0;n<=13;n++)for(let m=0;m<2**n;m++){
  const w=Array.from({length:n},(_,i)=>m>>i&1),a=[1,1,...w,1,1];
  const X=a.reduceRight((x,d)=>b*x+BigInt(d),0n);
  function read(x){let sum=0n,mark=0;while(x){const d=x%b;sum+=d;mark+=+(d===b-1n);x/=b;}return [sum,mark];}
  const [out,mark]=read((b*b-b+1n)*X);
  const mu=w.filter((d,i)=>i>0&&i<n-1&&d&&!w[i-1]&&!w[i+1]).length;
  if(out-read(X)[0]!==BigInt(mu)*(b-1n)||(b>=4n&&mark!==mu))throw Error("mismatch");
}
```

## Archive comparisons

- [Antipodal ambiguity in the even-base winding tournament](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14725-L14735): the base can alter which local symbol is distinguishable. Here b=3 retains the digit-sum witness but aliases the marked digit with a legitimate 101 column.
- [The rail certificate-box factorization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30777-L30783): detach the combinatorial read from the numerical capacity condition. Here identifying the negative column is base-free, and b≥3 supplies capacity for the positive columns.
- [The position/frequency localization split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65511-L65518): an aggregate observable need not locate a defect. Here the sum detects the number already at b=3, but the directly marked read needs another unit of room.
