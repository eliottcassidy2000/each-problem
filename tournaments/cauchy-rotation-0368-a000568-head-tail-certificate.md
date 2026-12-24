# Rotation 368 — independent head/tail certificate for archived A000568 n=144…150

Source [Opus S46g](https://github.com/eliottcassidy2000/math/commit/bf4d1dce180100bbb9c8c53cdc55f579f968a12e), [historical b-file lines 145–151](https://github.com/eliottcassidy2000/math/blob/bf4d1dce180100bbb9c8c53cdc55f579f968a12e/04-computation/b000568.txt#L145-L151). The archive moved from expensive DP to odd-partition enumeration. Here we give an independent certificate of the first 100 bits and the first 20 bits after the universal trailing-zero normalization for the seven final archived rows, without recomputing entire integers. Both tests passed. This checks 120 informative bits per row, not the missing middle bits or a full exact independent recomputation.

## Certified leading-bit window
Let I=2^binom(n,2)/n! be the identity-permutation contribution. For a nonidentity odd-cycle permutation with moved support t≥3 and c≤t/3 nontrivial cycles, the edge-orbit deficiency from the identity is at least

    (t−c)(n−t) + binom(t,2) − t²/6
    ≥ t(2n−t)/3−t/2 ≥ t(n/3−1/2).

Indeed each fixed vertex loses t−c cross-edge orbits; within moved vertices the cycle-orbit count is (t−c)/2 +Σ_{i<j}gcd(l_i,l_j)≤(ct−c)/2≤t²/6. There are at most n^t permutations with moved support t. Thus for h=floor(n/3−1/2), u=n/2^h<1, the relative nonidentity contribution is ≤Σ_{t≥3}u^t=u³/(1−u). Exact rational enclosure:

    I ≤ a(n) ≤ I(1+n³/[2^(2h)(2^h−n)]).

For archived bit-length B, shift both endpoints by 2^(B−100) and take integer floors. All seven enclosures certify the same first 100 bits as the archived number. Leading hex table (25 hex digits, no floating arithmetic):

- n=144, bitlength=9467, h=47, head=a51dd0fb27337b5e18d733bee, both endpoint floors match
- n=145, bitlength=9604, h=47, head=91c20b758ac547d3f29e3135c, both endpoint floors match
- n=146, bitlength=9741, h=48, head=ff935dbc9121ce9a35afadf51, both endpoint floors match
- n=147, bitlength=9880, h=48, head=de8ac48f4bdebe58ffba0fa2e, both endpoint floors match
- n=148, bitlength=10020, h=48, head=c07803f18db9b961ba9314713, both endpoint floors match
- n=149, bitlength=10161, h=49, head=a557a32c49a4b3df1f6b737e7, both endpoint floors match
- n=150, bitlength=10303, h=49, head=8d17957b201f51cf76f8b4799, both endpoint floors match

## Independent normalized low-bit window
Use [rotation 367](https://github.com/eliottcassidy2000/each-problem/commit/3c71710f9bbca53b5b10c7a864498c7a5d3e04ab) with r=20. The cutoff needs at most 8 odd parts on even orders, 7 on odd orders. Exact normalized residues (a(n)/2^floor(n/2) mod 2^20):

- n=144: 872896; 202341 partitions in cutoff, 12727 nonzero contributions, archive match
- n=145: 618459; 100743 partitions in cutoff, 12212 nonzero contributions, archive match
- n=146: 874444; 218734 partitions in cutoff, 13600 nonzero contributions, archive match
- n=147: 286809; 108020 partitions in cutoff, 13302 nonzero contributions, archive match
- n=148: 602484; 236304 partitions in cutoff, 14595 nonzero contributions, archive match
- n=149: 420167; 115716 partitions in cutoff, 13475 nonzero contributions, archive match
- n=150: 143892; 255024 partitions in cutoff, 15152 nonzero contributions, archive match

Replay pseudocode: enumerate weakly increasing odd compositions with fixed part count c and sum n, skipping c with g_ε(c)≥20. For each λ compute E=(n−c)/2+Σ gcd(l_i,l_j), accumulate v₂(m_l!) in u and odd part of z_λ modulo 2^20; add 2^(E−u−floor(n/2)) times the modular inverse of that odd denominator when the exponent is below20. Newton inverse iteration x←x(2−Zx) doubles precision from x=1. Compare against the integer from the pinned b-file after dividing by 2^floor(n/2). All exact BigInt arithmetic.

Three roots: S46g LCD enumeration, S46f CRT bit-length audit, [fixed-excess Burnside ladder](https://github.com/eliottcassidy2000/each-problem/commit/876bcc6b72bee900f323ee1043d9c6675353c310). The peer's [reflected extreme-support collision law](https://github.com/eliottcassidy2000/each-problem/commit/924f3d30c3781186fd66a03cf89541196f6a818d) is a useful contrast: two ends of a long integer can be certified independently without implying an injective joint read. This procedure catches endpoint transcription or truncation errors, and leaves the middle explicitly uncertified.
