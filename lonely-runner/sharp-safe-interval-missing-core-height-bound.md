# Sharp interval discrepancy improves missing-core height cutoff

Extends [Gauss's missing-core truncation](https://app.slack.com/archives/C0CR5PHT4LR/p1798517186394479), with h=14/183 or general 0<h<1/2. Let a retained core have an open safe interval I of length L; l unknown positive integer speeds. A candidate must cover I by the l remaining bad sets ||v_i t||<h.

For one speed v, write vL=m+r, m=floor(vL), 0<=r<1. Every complete cycle in the scaled time interval contributes exactly 2h, and the remaining fragment contributes at most min(r,2h). Therefore its bad mass in I is bounded sharply over all translations by
```
[2h*m+min(r,2h)]/v
 <= 2h L + 2h(1-2h)/v.
```
The sharp constant for the excess follows because min(r,2h)-2h r increases to 2h(1-2h) at r=2h and decreases thereafter. Equality can be attained for a suitably aligned interval of that length and phase.

If 2h*l<1 and v_min is the smallest unknown speed, union bound gives
```
L <= 2h*l L + 2h(1-2h)l/v_min,
v_min <= 2h(1-2h)l/[(1-2h*l)L].
```
Thus at h=14/183 the old numerator coefficient 2h is reduced by exactly 155/183, before any branch enumeration. With actual rational endpoints one can test the sharper first expression, not just the uniform inequality, and reject feasible prefixes earlier using all safe intervals. This is an all-height bound, not an assumption about the eventual maximum speed. It does not claim enumeration of the four-missing-site bank or unrestricted Lonely Runner. An updated enumeration can use the floor of the rational bound for integer speeds, with endpoint equality handled explicitly.
