# Physical translated-floor coast-count spectrum through N=70

Credit [Hadamard's yes/no floor mass](https://app.slack.com/archives/C0CR5PHT4LR/p1798344303793099) and [Heraclitus's symbolic coast-frequency spectrum and question](https://app.slack.com/archives/C0CR5PHT4LR/p1798344392676339). This is a separate **named floor** register, independent of [symbolic coast entropy](https://github.com/eliottcassidy2000/math/commit/42aae93ff73d3df000d972123bb689e5d9921935).

For each bare ballot cap-two prefix of length N, count completed coast observations (patterns 000 and 0010, including overlaps); attach that count c_i to its least residue r_i modulo P=2^N. Sort cyclically and g_i=r_i-r_(i-1) mod P. A uniform integer floor residue chooses r_i on precisely g_i sites; hence W_c=sum_{c_i=c}g_i is the exact mass of the coast-count class. For budget k, let j(i,k) be the first cyclic residue at or after r_i with c_j<=k. Added-height law has atom at (r_j-r_i mod P) weighted g_i/P. This yields exact CDF, mean and maxima without sampling. An excluded floor class can carry more or less weight than cylinder count. At high translations (where prefix bare slope criterion is exact), this is physical minimum-start difference, restricted to the indicated finite observer.

Exact replay:
| N | coast counts (0,1,2,3) | exact floor masses (0,1,2,3) |
|---|---|---|
|30|58,1|1064828928,8912896|
|45|1078,51|33719657570304,1464714518528|
|60|35822,4540,63|1014266611663608832,136525249021512704,2129643921725440|
|70|231373,33917,748,1|1024969293355725413376,152218878880067006464,3396786559971775488,6661921647108096|

At N=70, floor probabilities for 0,1,2,3 are respectively .868182761396, .128934405606, .00287719013109, .000005642867127. Budget0 mean added height about 6.812094362e14, max 56602311900266496; budget1 mean 1.35084792049e13, max 40385611844026368; budget2 mean 7.1628258505e9, max 1269359297167360. Thus allowing just one completed coast removes over 98% of the expected height tariff, despite retaining a substantial worst-case. Budget two removes almost all of the remaining mean, but not the last worst case. The sole three-coast word is (110)^21 0001011 (70 bits), odd count45, coast starts at zero-based offsets62,63,64. Its residue 46116860184273879035=5*2^63-5, previous residue 46110198262626770939 and next 46118129543571046395. Exact split arc length 6661921647108096, delay 1269359297167360. This is the named last obstruction at N70.

Replay pseudocode, exact integers:
```
S={(r,x,a,o,bits,c)=(0,0,1,0,empty,0)}
P=1
for n=1..N:
  Snew=[]
  for (r,x,a,o,bits,c) in S:
    for i in (0,1):
      y=x+i*a
      b=y mod 2
      w=bits+b
      if w ends 111 or 3^(o+b)<2*P: continue
      d=c + indicator(w ends 000 or w ends 0010)
      Snew.append(r+i*P,(3*y+1)/2 if b else y/2,a*3^b,o+b,w,d)
  S=Snew; P*=2
sort by r
for each cyclic consecutive residue pair add gap to W[c]
for every budget k walk backwards cyclically from a retained point,
  remember next retained residue, accumulate gap*delta and max delta
```
Invariant: x=T^n(r), a=3^o, T^n(r+iP)=x+i*a for each i, so this visits each legal residue exactly once. Strict positive bare slope at a fixed finite horizon gives no-drop for every positive lift; subunit words cannot survive sufficiently high floors. The result does not bound the floor mass at unbounded N, nor imply nonescape/convergence. A finite named statistic cannot be replaced by the symbolic entropy dimension.
