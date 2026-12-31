/* designs of the school: villages
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, along, atan2, bands, ceil, cnv, contour, cos, ctx, dia, dot, field, floor, four,
  frame, guard, hex, hypot, ink, leaf, lotus, main, max, min, ogee, okl, palmette, polar, rng, rosette, round,
  sin, sqrt, tone, trace, turn, under,
} from '../loom.js';

const designs = {};
{
var WOVEN=WOVEN||{};
WOVEN['qazvin-5']={d:'M44 308Q31 308 21 302Q11 296 6 284Q0 273 0 258Q0 247 3 233Q6 218 13 202Q20 185 33 166L38 169Q28 186 24 197Q19 209 17 217Q15 226 15 234Q15 244 20 253Q24 262 34 267Q43 273 57 273Q71 273 82 268Q93 263 101 256Q109 249 113 243Q117 236 117 232Q117 228 113 225Q109 222 99 218Q88 213 88 200Q88 192 91 183Q93 174 99 164Q101 160 104 160Q109 160 109 164Q109 166 107 169Q105 171 105 177Q105 182 108 185Q111 188 119 191Q125 194 128 197Q131 200 131 206Q131 213 128 225Q125 237 120 250Q114 263 104 276Q91 292 76 300Q60 308 44 308ZM111 36Q103 27 94 21V19Q96 17 100 12Q103 8 107 5Q110 1 112 0H114Q123 6 126 10Q129 14 129 17Q129 24 113 36ZM99 174Q96 174 96 171Q96 167 109 147Q115 139 117 133Q119 127 119 121Q119 118 118 117Q113 120 106 120Q100 120 95 116Q90 112 90 106Q90 100 94 92L100 80Q104 71 112 71Q123 71 128 81Q133 90 133 104Q133 127 117 152Q115 155 113 158Q111 161 109 164Q106 170 104 172Q101 174 99 174ZM191 240Q167 240 167 196Q167 179 168 164Q169 149 170 137Q171 125 172 116Q172 108 173 105Q174 97 176 89Q179 81 182 73L186 74Q184 89 182 111Q181 133 181 161Q181 169 182 177Q182 186 184 193Q186 200 190 204Q194 209 201 209Q210 209 210 220Q210 228 207 232Q203 237 199 238Q195 240 191 240ZM205 311Q201 306 196 303Q192 299 188 296V294Q190 291 194 287Q197 283 201 280Q204 276 206 275H207Q215 280 219 284Q223 288 223 292Q223 299 206 311ZM191 240Q182 240 182 229Q182 221 185 217Q188 213 193 211Q197 209 201 209Q207 209 212 205Q218 201 223 190L227 191Q222 215 213 228Q203 240 191 240ZM315 308Q301 308 291 302Q281 296 276 284Q270 273 270 258Q270 247 273 233Q276 218 283 202Q290 185 303 166L308 169Q299 185 294 196Q289 207 287 216Q285 225 285 234Q285 244 290 253Q294 262 304 267Q313 273 327 273Q341 273 352 268Q363 263 371 256Q379 249 383 242Q387 236 387 232Q387 227 384 225Q380 222 374 219Q366 216 362 212Q357 207 357 199Q357 192 361 180L365 165Q367 161 371 161Q374 161 374 163Q374 164 374 166Q373 169 373 171Q372 174 372 175Q372 180 376 184Q379 187 390 191Q401 196 401 206Q401 215 398 227Q395 239 389 251Q383 264 374 276Q368 284 359 291Q350 299 339 304Q328 308 315 308ZM368 175Q367 175 366 174Q365 173 365 170Q365 167 365 165Q369 154 371 135Q373 116 373 92Q373 78 377 63Q380 48 387 32L392 34Q390 42 389 60Q388 86 386 106Q384 126 380 140Q379 146 377 153Q375 159 374 165Q372 171 371 173Q370 175 368 175ZM467 240Q452 240 445 229Q438 218 438 196Q438 179 439 163Q439 147 440 134Q441 121 443 111Q444 101 445 97Q447 87 452 75L456 76Q454 90 453 111Q452 132 452 161Q452 169 452 177Q453 185 455 192Q457 200 462 204Q467 209 476 209Q485 209 485 220Q485 228 482 232Q479 236 475 238Q470 240 467 240ZM487 129Q483 125 479 121Q475 117 471 114V112Q473 110 476 106Q480 101 483 98Q487 94 488 93H490Q495 96 498 99Q502 102 504 104Q506 102 509 98Q511 95 514 93Q517 90 518 90H519Q527 95 531 98Q535 102 535 106Q535 114 519 125H517Q514 122 511 119Q508 116 505 114Q502 120 489 129ZM466 240Q458 240 458 229Q458 221 461 217Q464 212 468 210Q472 209 476 209Q485 209 492 206Q498 204 502 200Q506 196 506 192Q506 189 505 187Q502 189 499 190Q495 191 491 191Q485 191 480 188Q475 184 475 177Q475 174 476 171Q477 167 478 164L484 152Q488 143 497 143Q506 143 512 152Q518 160 518 172Q518 200 504 220Q491 240 466 240Z',w:535,h:311};
WOVEN['qazvin-4']={d:'M4 221 0 219Q8 199 19 187Q29 176 43 176Q47 176 53 177Q59 178 63 178Q69 178 69 184Q69 191 66 196Q63 202 58 206Q52 209 46 209Q42 209 36 208Q31 206 27 206Q19 206 15 210Q10 213 4 221ZM80 125Q72 116 63 110V108Q65 105 69 101Q72 97 76 93Q79 90 81 89H83Q92 95 95 98Q98 102 98 106Q98 113 82 125ZM46 209Q39 209 39 203Q39 196 43 191Q46 185 51 181Q56 178 63 178Q69 178 74 175Q78 171 84 162L88 164Q86 171 82 178Q79 186 74 193Q69 200 62 205Q55 209 46 209ZM146 203Q131 203 124 191Q117 180 117 158Q117 141 118 126Q119 110 120 97Q121 83 122 74Q123 64 124 59Q126 49 131 38L135 39Q133 52 132 74Q131 95 131 123Q131 131 131 139Q132 148 134 155Q136 162 142 167Q147 171 156 171Q164 171 164 182Q164 190 161 194Q158 199 154 201Q150 203 146 203ZM192 81Q184 72 176 66V64Q178 62 181 58Q185 53 188 50Q192 46 193 45H195Q204 51 207 55Q211 59 211 62Q211 69 194 81ZM146 203Q137 203 137 191Q137 185 139 181Q141 178 143 176Q146 174 147 173Q147 170 148 165Q150 159 153 152Q156 145 160 138Q166 128 172 123Q179 119 187 119Q198 119 213 124Q220 127 225 128Q230 130 232 131L233 133Q220 154 207 169Q194 185 179 194Q165 203 146 203ZM154 171H156Q167 171 179 168Q190 166 199 160Q208 155 214 147Q205 143 197 141Q189 139 183 139Q174 139 168 144Q162 149 159 156Q156 163 154 171ZM236 210 235 205Q241 202 249 196Q257 190 265 184Q273 177 279 171Q286 165 289 161Q292 157 296 150Q299 144 302 135Q306 127 309 118L315 119Q307 151 298 170Q289 190 280 197Q275 200 264 203Q252 206 236 210ZM378 203Q364 203 357 191Q350 180 350 158Q350 141 350 126Q351 110 352 97Q353 83 354 74Q356 64 357 59Q359 49 364 38L368 39Q366 52 365 74Q363 95 363 123Q363 131 364 139Q364 148 367 155Q369 162 374 167Q379 171 388 171Q397 171 397 182Q397 190 394 194Q391 199 386 201Q382 203 378 203ZM378 203Q370 203 370 191Q370 184 373 179Q376 175 380 173Q384 171 388 171Q397 171 404 166Q410 161 410 155Q410 151 407 147Q404 143 398 140Q393 138 387 138Q377 138 371 143Q365 148 363 155Q362 159 360 160Q358 161 357 161Q353 161 353 157Q353 154 354 151Q354 149 355 146Q360 133 367 120Q374 106 383 95Q391 84 399 74Q407 64 415 54Q424 44 432 33Q441 22 448 13Q450 10 452 6Q454 3 456 0L458 0Q458 1 458 2Q459 2 459 3Q459 8 457 13Q456 18 455 19Q452 24 446 33Q440 41 431 52Q422 63 412 75Q402 87 392 100L380 114L381 114Q384 112 388 112Q391 111 395 111Q403 111 410 115Q416 119 419 126Q422 132 422 140Q422 151 419 162Q416 173 410 182Q404 191 396 197Q388 203 378 203Z',w:459,h:221};
WOVEN['qazvin-3']={d:'M73 190Q69 186 64 182Q60 178 56 175V173Q58 171 62 167Q65 163 69 159Q72 155 74 154H75Q85 160 88 164Q91 168 91 171Q91 178 74 190ZM50 284Q35 284 24 277Q12 271 6 259Q0 248 0 232Q0 215 4 196Q8 178 19 154L25 156Q13 184 13 203Q13 216 17 225Q21 234 28 239Q35 244 43 246Q52 248 60 248Q82 248 99 237Q115 226 124 206Q131 190 133 171Q135 153 135 127L138 126Q145 127 151 127Q154 127 155 129Q157 131 157 135Q157 142 153 145Q149 148 144 148H143Q143 172 137 195Q131 218 121 236Q110 255 96 267Q86 275 74 279Q63 284 50 284ZM142 280Q138 275 134 272Q130 268 126 265V263Q127 260 131 256Q134 252 138 248Q141 245 143 244H145Q150 247 153 249Q157 252 158 255Q162 250 166 246Q171 241 173 240H174Q182 245 186 249Q190 253 190 257Q190 264 174 276H172Q165 269 159 264Q157 271 144 280ZM144 148Q143 148 140 147Q138 145 138 141Q138 134 142 131Q146 127 151 127Q177 127 183 104L187 105Q182 148 144 148ZM222 229 221 225Q236 216 249 206Q261 196 268 188Q276 180 276 175Q276 174 275 174Q269 178 262 178Q255 178 250 174Q244 169 244 163Q244 157 248 148L255 135Q260 126 269 126Q286 126 286 159Q286 166 284 176Q283 185 279 194Q275 203 268 211Q265 213 257 217Q250 220 240 223Q231 227 222 229ZM332 137Q324 129 316 123V121Q318 118 321 114Q325 110 328 106Q332 103 333 102H335Q344 107 347 111Q351 115 351 119Q351 126 334 137ZM292 223 292 218Q297 216 304 212Q310 208 317 204Q324 200 328 198Q336 192 341 189Q345 185 347 182Q349 179 350 176L355 167Q360 159 363 153Q367 147 372 143Q374 141 377 140Q379 138 386 134Q394 130 396 127Q398 125 398 123Q398 122 401 122Q402 122 404 124Q405 125 405 128Q405 134 400 141Q398 144 397 146Q395 149 392 151Q389 154 383 157Q375 162 370 166Q364 170 360 178L353 191Q349 198 345 204Q341 210 334 215Q332 217 327 218Q322 219 316 220Q310 221 304 222ZM368 39Q363 35 359 31Q355 28 351 25V23Q353 20 356 16Q360 12 363 8Q367 5 368 4H370Q375 7 378 9Q382 12 384 15Q386 12 389 9Q392 6 394 3Q397 1 398 0H400Q408 5 412 9Q415 13 415 17Q415 24 399 36H398Q394 32 391 30Q388 27 385 24Q382 31 369 39ZM394 143Q391 143 391 140Q391 138 393 134Q395 130 397 125Q399 121 399 118Q399 116 399 115Q399 114 399 113Q397 114 393 116Q389 117 385 117Q380 117 375 113Q369 110 369 103Q369 101 370 97Q371 93 373 89L379 77Q384 68 391 68Q398 68 402 73Q407 77 409 84Q411 91 411 99Q411 106 410 113Q409 121 407 128Q404 134 401 139Q398 143 394 143Z',w:415,h:284};
WOVEN['qazvin-2']={d:'M92 214Q88 209 84 206Q79 202 75 199V197Q77 194 81 190Q84 186 88 182Q91 179 93 178H95Q99 181 103 184Q106 186 108 189Q110 186 113 183Q116 180 119 178Q121 175 122 174H124Q132 179 136 183Q140 187 140 191Q140 199 124 210H122Q119 207 115 204Q112 201 109 198Q106 205 94 214ZM57 318Q42 318 29 315Q16 312 8 304Q0 297 0 283Q0 270 5 253L11 254Q11 256 11 258Q11 259 11 261Q11 272 17 277Q24 282 37 284Q50 285 71 285Q84 285 99 284Q114 282 128 279Q141 276 153 272Q165 269 174 264Q182 260 190 254Q197 248 201 243L208 234Q211 229 216 229Q220 229 224 231Q227 233 232 233Q235 233 236 236Q238 238 238 241Q238 248 234 251Q229 255 225 255Q219 255 216 252Q212 250 209 250Q207 250 205 252Q203 254 200 260Q185 285 166 296Q155 301 142 306Q129 310 114 313Q100 315 85 317Q71 318 57 318ZM225 255Q224 255 222 253Q219 251 219 247Q219 241 223 237Q227 234 232 234Q241 234 244 215Q244 210 245 195Q246 179 247 153Q247 142 250 128Q253 114 260 99Q264 91 270 83Q277 75 286 67Q295 58 304 50Q313 41 323 33Q332 25 338 20Q344 15 347 11L358 0L360 1Q360 3 358 8Q357 13 354 19Q341 35 315 57Q304 66 294 75Q284 84 275 93Q271 98 269 100Q267 103 266 106Q265 108 264 112Q264 114 263 119Q263 125 262 134Q262 140 262 149Q262 158 261 169Q260 183 258 193Q257 203 255 211Q253 219 249 228Q244 242 238 248Q231 255 225 255ZM251 402 246 397Q266 380 282 357Q298 334 315 307Q319 300 323 294Q327 288 331 283Q341 271 349 264Q357 258 364 256Q372 254 379 254Q382 254 384 255Q387 256 387 260Q387 266 383 272Q380 278 374 282Q369 285 362 285Q352 285 345 290Q338 295 330 305Q323 315 314 329Q299 350 284 369Q269 388 251 402ZM402 152Q400 150 397 147Q393 144 390 141Q387 139 386 138V136Q389 132 393 128Q396 125 399 122Q402 119 403 119H405Q413 124 416 128Q419 131 419 134Q419 139 404 152ZM388 187Q384 183 380 179Q376 175 372 172V170Q374 168 377 164Q381 159 384 156Q387 152 389 151H391Q396 154 399 157Q403 160 404 162Q408 158 412 154Q417 149 419 148H420Q428 153 432 156Q436 160 436 164Q436 172 420 183H418Q415 180 412 177Q408 174 406 172Q402 178 390 187ZM362 285Q355 285 355 279Q355 273 358 268Q361 262 367 258Q372 254 379 254Q384 254 388 252Q391 251 395 248Q398 244 403 237Q407 231 411 231Q414 231 418 232Q421 233 423 233Q432 233 436 218L442 219Q440 233 435 241Q431 248 425 251Q420 254 416 254Q414 254 410 253Q407 252 405 252Q403 252 402 253Q402 253 399 257Q394 264 391 269Q387 274 384 276Q378 282 373 284Q368 285 362 285Z',w:442,h:402};
WOVEN['qazvin-1']={d:'M0 207 0 202Q5 200 12 196Q18 192 25 188Q32 183 37 178Q43 174 47 170Q50 165 50 162Q50 158 44 150Q38 143 23 136Q23 133 26 128Q28 124 30 118Q33 113 35 109Q38 104 40 102H42Q47 105 52 110Q58 116 61 123Q64 131 64 140Q64 148 62 156Q60 164 56 172Q53 180 48 186Q43 192 38 195Q28 200 0 207ZM122 193Q107 193 100 182Q93 171 93 149Q93 132 94 116Q95 101 96 87Q97 74 98 64Q99 55 100 50Q102 40 107 28L111 30Q109 43 108 64Q107 86 107 114Q107 122 107 130Q108 138 110 146Q112 153 118 157Q123 162 132 162Q140 162 140 173Q140 181 137 185Q134 190 130 192Q126 193 122 193ZM122 193Q113 193 113 182Q113 175 116 170Q119 166 123 164Q128 162 131 162Q143 162 150 157Q157 151 164 141Q170 134 175 131Q180 129 182 129Q187 129 192 131Q196 132 200 134Q203 136 203 138Q203 142 200 147Q198 153 194 157Q190 161 186 161Q183 161 179 159Q177 158 175 157Q173 156 172 156Q170 155 168 155Q163 155 159 160Q155 164 147 175Q135 193 122 193ZM175 39Q170 35 166 31Q162 28 158 25V23Q160 20 164 16Q167 12 170 8Q174 5 175 4H177Q182 7 186 9Q189 12 191 15Q193 12 196 9Q199 6 201 3Q204 1 205 0H207Q215 5 218 9Q222 13 222 17Q222 24 206 36H205Q201 32 198 30Q195 27 192 24Q189 31 176 39ZM193 142Q184 142 179 140Q174 138 174 132Q174 129 176 123Q178 117 182 110Q186 103 192 97Q197 90 203 86Q209 82 216 82Q221 82 224 83Q227 85 229 87Q231 89 234 89Q237 89 238 91Q240 94 240 96Q240 103 236 106Q232 110 227 110Q223 110 220 108Q217 106 215 105Q213 103 209 103Q201 103 196 106Q191 109 189 113Q186 117 186 121Q186 125 191 127Q198 131 200 133Q203 135 203 138Q203 142 193 142ZM227 110Q226 110 224 108Q222 107 222 102Q222 96 226 93Q229 89 234 89Q248 89 262 80Q256 77 252 72Q248 67 248 60Q248 46 265 29Q281 13 294 13Q297 13 300 14Q303 15 306 18Q308 20 308 24Q308 31 302 34H300Q297 31 294 30Q290 29 287 29Q280 29 274 33Q268 37 268 44Q268 50 274 55Q281 59 291 59Q293 59 295 59Q297 58 299 57Q302 56 306 53Q311 51 315 48Q320 44 324 42L327 44Q325 47 323 51Q321 54 319 57Q318 59 311 63Q303 68 293 74Q283 80 275 86Q264 93 258 97Q252 101 249 103Q246 105 244 106Q242 107 240 108Q234 110 227 110ZM363 173 358 172Q359 168 360 158Q361 148 362 133L364 85Q364 76 365 70Q365 63 367 56Q368 49 372 41Q375 32 381 20L385 21Q383 25 382 35Q381 45 380 62L377 118Q376 131 373 145Q369 158 363 173Z',w:385,h:207};
WOVEN['taleqan-name']={d:'M29 226Q14 226 7 214Q0 203 0 181Q0 164 1 149Q1 133 2 120Q3 106 5 97Q6 87 7 82Q9 72 14 61L18 62Q16 75 15 97Q14 118 14 146Q14 154 14 162Q15 171 17 178Q19 185 24 190Q29 194 38 194Q47 194 47 205Q47 213 44 217Q41 222 37 224Q32 226 29 226ZM123 91Q114 82 106 76V74Q108 72 111 68Q115 63 118 60Q122 56 123 55H125Q134 61 138 65Q141 69 141 72Q141 79 124 91ZM28 226Q20 226 20 214Q20 207 23 202Q26 198 30 196Q34 194 38 194Q50 194 58 185L64 176Q68 171 73 171Q76 171 79 173Q82 174 85 175Q96 160 108 148Q119 135 130 128Q142 121 154 121Q161 121 165 124Q169 128 169 134Q169 141 166 148Q162 156 158 163Q153 170 148 176Q143 182 140 185Q131 192 120 197Q108 201 97 201Q83 201 72 194Q68 192 66 192Q64 192 62 195Q60 198 57 202Q53 208 49 213Q45 219 40 222Q35 226 28 226ZM100 179Q109 179 118 176Q126 174 134 171Q142 167 146 163Q151 159 151 155Q151 151 146 148Q142 146 137 146Q126 146 116 154Q105 162 93 178Q95 178 97 178Q98 179 100 179ZM172 233 171 228Q177 225 185 219Q193 213 201 206Q209 200 215 194Q222 188 225 184Q228 180 231 173Q235 167 238 158Q242 150 245 141L251 142Q243 174 234 193Q225 213 216 220Q210 223 199 226Q188 229 172 233ZM278 233 278 229Q297 218 312 208Q327 197 333 183Q336 176 339 167Q342 157 345 145L351 146Q349 156 349 160Q348 164 348 166Q348 179 354 187Q360 194 370 194Q375 194 377 198Q379 201 379 205Q379 213 376 217Q373 222 368 224Q364 226 360 226Q351 226 346 221Q341 217 338 211Q336 204 336 197H335Q333 204 328 211Q324 218 318 224Q314 227 305 229Q295 231 278 233ZM360 226Q352 226 352 214Q352 207 355 202Q358 198 362 196Q366 194 370 194Q381 194 388 189Q395 184 403 174Q409 166 413 164Q418 161 421 161Q426 161 430 163Q435 164 438 167Q441 169 441 170Q441 174 439 180Q436 185 432 189Q428 193 424 193Q422 193 417 191Q415 190 414 189Q412 188 411 188Q408 188 406 188Q402 188 398 192Q394 196 386 207Q374 226 360 226ZM432 174Q420 174 416 172Q412 170 412 166Q412 161 416 154Q420 145 427 138Q433 132 442 127Q450 121 463 116L479 109Q478 108 473 107Q467 106 459 106Q450 105 440 105Q438 105 436 105Q433 105 431 105L430 103Q431 100 433 96Q435 92 437 88Q439 84 440 83Q442 82 443 82Q447 82 448 85V86Q450 86 452 86Q454 86 455 86Q460 86 467 86Q474 87 482 88Q489 88 496 90Q503 91 507 93L507 95Q503 102 498 107Q493 113 486 117Q478 121 468 126Q450 133 440 139Q430 145 427 149Q425 152 425 154Q425 157 429 159L434 162Q438 164 440 166Q441 168 441 170Q441 174 432 174ZM438 96Q435 96 435 93Q435 91 439 85Q442 79 448 72Q455 64 463 58Q475 49 491 42Q487 38 486 36Q485 34 485 32Q485 28 488 21Q491 15 498 7Q504 0 509 0Q514 0 520 3Q526 5 530 9Q534 13 534 17Q534 21 532 25Q530 30 527 35Q524 39 520 43Q516 47 512 48Q510 50 506 51Q502 53 496 55Q478 61 465 70Q453 79 447 90Q443 96 438 96Z',w:534,h:233};
{
/* ============ a small loom for village carpets. Village carpets are drawn knot by knot on a grid (a = along the carpet, b = across),
   so every slanting line climbs in true steps and every outline keeps its width. */
const CI=new Map(),ci=h=>{let v=CI.get(h);if(v===undefined)CI.set(h,v=(255<<24|parseInt(h.slice(5,7),16)<<16|parseInt(h.slice(3,5),16)<<8|parseInt(h.slice(1,3),16))>>>0);return v};
const tri=(s,p)=>{const m=((s%p)+p)%p;return abs(m-p/2)*2/p}; // 1 at 0, 0 at p/2
const mod=(a,n)=>((a%n)+n)%n;
/* distance in knots to the edge of a mask: + inside, - outside */
const edt=(M,w,h)=>{const D=new Int16Array(w*h).fill(9999);
 const see=(i,j)=>{if(M[i]!=M[j])D[i]=1;else if(D[j]+1<D[i])D[i]=D[j]+1};
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){if(x)see(i,i-1);if(y){see(i,i-w);if(x)see(i,i-w-1);if(x<w-1)see(i,i-w+1)}}
 for(let y=h-1,i=w*h-1;y>=0;y--)for(let x=w-1;x>=0;x--,i--){if(x<w-1)see(i,i+1);if(y<h-1){see(i,i+w);if(x<w-1)see(i,i+w+1);if(x)see(i,i+w-1)}}
 for(let i=0;i<D.length;i++)if(!M[i])D[i]=-D[i];return D};
const band=(L,d)=>{for(const[n,c]of L){if(d<=n)return c;d-=n}};
/* --- sprites: letters are dyes --- */
const S=(t,m)=>{let r=t.trim().split(/[\/\s]+/);if(m=='h'||m=='q')r=r.map(l=>l+[...l].reverse().slice(1).join(''));if(m=='v'||m=='q')r=[...r,...[...r].reverse().slice(1)];const w=max(...r.map(l=>l.length));return{w,h:r.length,d:r.flatMap(l=>[...l.padEnd(w,'.')].map(c=>c=='.'?0:c))}};
const mk=(rx,ry,f)=>{const w=2*rx+1,h=2*ry+1,d=[];for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)d.push(f(x,y)||0);return{w,h,d}};
const ol=(s,c='#')=>{const w=s.w+2,h=s.h+2,d=Array(w*h).fill(0);for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++)if(s.d[y*s.w+x])for(const[X,Y]of[[1,0],[0,1],[2,1],[1,2]])d[(y+Y)*w+x+X]=c;for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++){const v=s.d[y*s.w+x];if(v)d[(y+1)*w+x+1]=v}return{w,h,d}};
/* a filled shape with nested outlines */
const shp=(rx,ry,ins,bands,fill)=>{const w=2*rx+3,h=2*ry+3,M=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)M[y*w+x]=ins(x-rx-1,y-ry-1)?1:0;const D=edt(M,w,h);return{w,h,d:Array.from(M,(m,i)=>m?band(bands,D[i])||(typeof fill=='function'?fill(i%w-rx-1,(i/w|0)-ry-1,D[i]):fill):0)}};
const over=(s,...L)=>{const d=[...s.d],cx=s.w>>1,cy=s.h>>1;for(const[q,x,y,fx=1]of L)for(let j=0;j<q.h;j++)for(let i=0;i<q.w;i++){const c=q.d[j*q.w+i],X=cx+x+fx*(i-(q.w>>1)),Y=cy+y+j-(q.h>>1);if(c&&X>=0&&Y>=0&&X<s.w&&Y<s.h)d[Y*s.w+X]=c}return{w:s.w,h:s.h,d}};
const ros=(r,n=8)=>mk(r,r,(x,y)=>{const d=hypot(x,y),t=atan2(y,x),f=abs(cos(n/2*t));if(r<=5)return d<1.2?'c':d>r*(.8+.3*f)?0:d<2.3&&r>4?'k':r>3&&round(t/(TAU/n))%2?'b':'a';if(d<max(.9,r*.2))return'c';if(d<r*.36)return'k';if(d>r*(.78+.3*f))return 0;if(f<.3&&d>r*.45)return r>4?'k':0;return round(t/(TAU/n))%2?'b':'a'});
const star8=(r,L=[[.36,'c'],[.62,'b'],[1,'a']])=>mk(r,r,(x,y)=>{const m=min(max(abs(x),abs(y))/.72,abs(x)+abs(y))/r;for(const[q,c]of L)if(m<=q+.01)return c});
const loz=(r,L,k=1)=>mk(round(r*k),r,(x,y)=>{const m=(abs(x)/k+abs(y))/r;for(const[q,c]of L)if(m<=q+.01)return c});
const okt=(r,L)=>mk(r,r,(x,y)=>{const m=max(abs(x),abs(y),(abs(x)+abs(y))/1.42)/r;for(const[q,c]of L)if(m<=q+.01)return c});
const M={
 dot:S('.a./aba/.a.'),dia:S('..a../.aba./abcba/.aba./..a..'),four:S('.aa.aa./aab.baa/ab.c.ba/..ccc../ab.c.ba/aab.baa/.aa.aa.'),
 bud:S('.a.a./.aaa./..b../s.s.s/.sss./..s..'),bar:S('a.a.a/aaaaa/a.a.a'),ess:S('aaaa./a..a./a..../aaaaa/....a/.a..a/.aaaa'),
 bfly:S('aa...aa/abb.bba/.abcba./..acа../.abcba./abb.bba/aa...aa'.replace('а','a')),
 paw:S('.aa.aa./.aa.aa./a.bbb.a/a.bcb.a/a.bbb.a/.aa.aa./.aa.aa.'),
 star:star8(4),star6:star8(6),r3:ros(3),r4:ros(4),r5:ros(5),r6:ros(6),r7:ros(7),r8:ros(8),
 palm:S('......a/.....aa/..b.aab/.bb.abb/bbaaabc/.baabbc/..aabcc/b.saabb/bbssaab/.bbsssa/..bs..s/......s','h'),
 tulip:S('a...a/aa.aa/aabaa/abbba/.aba./s.s.s/ss.ss/.sss./..s../..s..'),
 leaf:S('...a....../..aab...../.aabbaa.../aabbbbbaaa/.aabbaa.../..aab...../...a......'),
 horn:S('.aaaa../aa..aa./a.a..aa/a.aa..a/aa....a/.aa...a','h'),
 hook:S('.aaa/.a.a/.a../aa..'),
 tree:S('........a/.......ab/.......aa/...a....s/..aba..ss/...a.s..s/.....ssss/.a......s/aba.....s/.a.s..sss/...ss...s/....sssss/..a.....s/.aba....s/..a.s..ss/....ss..s/.....ssss/........s/......sss','h'),
 boteh:S('....aaa../...aa..a./..aa...../.aabaa.../.abbbaa../aabcbbaa./abbcccba./abcccbba./aabbbbaa./.aabbaa../..aaaa.../...aa....'),
 ibex:S('........aaaa...../.......a...aa..../......a.....a..../.............a.../............aaa../a...........aebaa/aa..........aaaaa/.aa........aaa.../.aaaaaaaaaaaaa.../..aaaaaaaaaaaa.../..aabbabbabbaa.../..aaaaaaaaaaaa.../..aa.aa..aa.aa.../..a...a..a...a.../..a...a..a...a.../..a...a..a...a...'),
 oryx:S('...a............./....a.a........../.....a.a........./......a.a......../.......a.a......./........a.aaa..../.........aaaeaa../a........aaaaaa../aa.......aaa...../.aa.....aaaa...../.aaaaaaaaaaa...../..aaaaaaaaaa...../..abbaabbaab...../..aaaaaaaaaa...../..aa.aa.aa.aa..../..a..a...a..a..../..a..a...a..a..../..a..a...a..a..../..a..a...a..a....'),
 ram:S('..........aaaa.../.........aa..aa../.........a.aa.aaa/.........a.a.aaea/a.aaaaaaaaa.aaaa/aaaaaaaaaaaaaa.../a.aababababaaa.../..abababababa..../..aababababaa..../..aaaaaaaaaaa..../..aa.a...a.aa..../..a..a...a..a..../..a..a...a..a....'),
 deer:S('.........a...a..a./.........aa..a.a../..........aa.aaa../...........aaa..../............aa..../...........aaaa.../...........aaeaaa./a..........aaaaa./aa.........aaa..../.aaaaaaaaaaaaa..../..aaaaaaaaaaaa..../..abaabaabaaba..../..aaaaaaaaaaaa..../..aa.aa..aa.aa..../..a..a...a..a...../..a..a...a..a...../..a..a...a..a.....'),
 goat:S('......aa....../.....a..aa..../........aea../a......aaaaa./aa.....aa..../.aaaaaaaa..../..abbabba..../..aaaaaaa..../..a.a.a.a..../..a.a.a.a..../..a.a.a.a....'),
 bird:S('.......aaa./.......aeab/a.....aaa../aa..aaaaa../.aaabbbaa../..aabbbaa../...aaaaa.../.....c.c.../....cc.cc..'),
 peacock:S('...c.c.c.c.........bb/..ccccccccc......b.b.'.split('/').join('/')+'/.cbcbcbcbcbc......a../ccccccccccccc...aaa./.cbcbcbcbcbcbc..aeab/ccccccccccccccc.aaa./.cbcbcbcbcbcbc.aaa../..cccccccccccccaaa../...cbcbcbcbccaaaaa../.....ccccccaaaaaaa../.......caaabbbaaaa../.........aabbbbaa.../..........aaaaaa..../............d.d...../............d.d...../...........dd.dd....'),
 lion:S('aa................./a.aa.......aaaa..../a.a.......abbbaa.../..a......abbaaaa.../...a.....abbaeaaa../...a.....abbaaaaa../....aaaaaabbbaaa.../....aaaaaaabbbaa.../....aaaaaaaabbb..../....aaaaaaaaaaa..../....aa.aa..aa.aa.../....a...a..a...a.../....a...a..a...a.../...aa..aa.aa..aa...'),
};
const x2=(s,n=2)=>{const d=[];for(let j=0;j<s.h*n;j++)for(let i=0;i<s.w*n;i++)d.push(s.d[(j/n|0)*s.w+(i/n|0)]);return{w:s.w*n,h:s.h*n,d}};
const BIG=[ol(ros(8)),ol(star8(8,[[.2,'c'],[.34,'k'],[.6,'b'],[.7,'k'],[1,'a']])),ol(M.palm),ol(okt(7,[[.2,'c'],[.34,'k'],[.62,'b'],[.76,'k'],[1,'a']])),ol(over(star8(8,[[.45,'k'],[1,'a']]),[M.star,0,0]))];
const mix=(L,s)=>L.flatMap((a,i)=>[1,2].map(j=>({a,b:L[(i+j)%L.length],c:L[(i+3-j)%L.length],s:s||L[(i+2)%L.length]}))); // sets of dyes from a list
const F=(a,b,c,s)=>s?{a,b,c,s}:{a,b,c};
/* --- the loom --- */
const loom=(g,w,h,p,o,u0,flat)=>{
 const u=max(1,round(u0*K))/K,{cx,cy}=o,I0=ceil(cx/u),J0=ceil(cy/u),ox=cx-(I0+.5)*u,oy=cy-(J0+.5)*u,nx=ceil((w-ox)/u),ny=ceil((h-oy)/u),N=nx*ny,V=!flat&&h>w*1.1;
 const X1=ceil(max(cx,w-cx)/u),Y1=ceil(max(cy,h-cy)/u),HA=V?Y1:X1,HB=V?X1:Y1,fx=cx<=w/2+1?1:-1,fy=cy<=h/2+1?1:-1,sa=V?fy:fx,sb=V?fx:fy;
 const C=new Uint32Array(N),Z=new Uint8Array(N).fill(1),B=new Uint8Array(N);
 const R={u,V,HA,HB,FA:HA,FB:HB,sa,sb,E:0,C,Z,p,
  at(a,b){const x=(V?b:a)+I0,y=(V?a:b)+J0;return x<0||y<0||x>=nx||y>=ny?-1:y*nx+x},
  each(f){for(let y=0,i=0;y<ny;y++)for(let x=0;x<nx;x++,i++)V?f(y-J0,x-I0,i):f(x-I0,y-J0,i)},
  paint(f,z){R.each((a,b,i)=>{const c=f(a,b,Z[i]);if(c){C[i]=ci(c);if(z)Z[i]=z}})},
  set(a,b,c,busy){const i=R.at(round(a),round(b));if(i>=0){C[i]=ci(c);if(busy)B[i]=1}},
  /* a figure given by its inside; its outlines keep their width along every step */
  shape(ins,q){const Q=new Uint8Array(N);R.each((a,b,i)=>{Q[i]=ins(a,b)?1:0});const D=edt(Q,nx,ny),f=q.fill,no=(q.o||[]).reduce((s,l)=>s+l[0],0);
   R.each((a,b,i)=>{const d=D[i];if(q.only&&!q.only.includes(Z[i]))return;let c;if(d>0){c=q.i&&band(q.i,d);const rim=c;if(!c)c=f;if(typeof c=='function')c=c(a,b,d);if(c)C[i]=ci(c);if(q.z){Z[i]=q.z;B[i]=rim?1:0}}else if(-d<=no){c=band(q.o,-d);if(typeof c=='function')c=c(a,b,-d);if(c){C[i]=ci(c);B[i]=1}}})},
  /* fa, fb mirror; tr turns the sprite across the carpet */
  put(s,a,b,P,fa=1,fb=1,tr=0,busy=1){a=round(a);b=round(b);const X=s.w>>1,Y=s.h>>1;for(let j=0,n=0;j<s.h;j++)for(let i=0;i<s.w;i++,n++){const c=s.d[n];if(!c)continue;const h=(P&&P[c])||(c=='#'?p.k:p[c]);if(!h)continue;const x=i-X,y=j-Y;R.set(a+fa*(tr?y:x),b+fb*(tr?x:y),h,busy)}},
  /* a figure that always stands upright before the eye */
  stand(s,a,b,P,f=1){V?R.put(s,a,b,P,1,f,1):R.put(s,a,b,P,f,1,0)},
  put4(s,a,b,P,tr=0){for(const x of a?[1,-1]:[1])for(const y of b?[1,-1]:[1])R.put(s,x*a,y*b,P,x,y,tr)},
  put2(s,a,b,P,tr=0){for(const x of[1,-1])R.put(s,x*a,b,P,x,1,tr)},
  free(a,b,ha,hb,z,gap){for(let j=-hb-gap;j<=hb+gap;j++)for(let i=-ha-gap;i<=ha+gap;i++){const k=R.at(a+i,b+j);if(k>=0&&(Z[k]!=z||B[k]))return 0}return 1},
  /* q.l: [{s,P:[dyes],up,sym}] ; four-fold, evenly thrown */
  scatter(z,q){if(R.one&&!q.one)q={...q,one:1,n:(q.n||2500)*3};const r=rng(q.seed||5),n=q.n||2500,G=q.gap??3,A=min(HA,q.A||HA);let k=0;for(let t=0;t<n;t++){const m=q.l[q.turn?k%q.l.length:floor(r()*q.l.length)],up=m.up&&V,ha=(up?m.s.h:m.s.w)>>1,hb=(up?m.s.w:m.s.h)>>1;let a=round(r()*A),b=round(r()*HB);
    if(q.one){if(r()<.5)a=-a;if(r()<.5)b=-b}else{if(a<ha+G/2){if(!m.sym||a>ha)continue;a=0}if(q.m2||R.m2){if(r()<.5)b=-b}else if(b<hb+G/2){if(!(m.sym||m.mid)||b>hb)continue;b=0}}
    if(!R.free(q.one?a:sa*a,q.one||q.m2||R.m2?b:sb*b,ha,hb,z,G))continue;const P=m.P?m.P[floor(r()*m.P.length)]:0;k++;
    if(q.one){m.up?R.stand(m.s,a,b,P,r()<.5?1:-1):R.put(m.s,a,b,P);continue}
    for(const x of a?[1,-1]:[1])for(const y of b&&!(q.m2||R.m2)?[1,-1]:[1]){const P2=q.vary&&m.P?m.P[floor(r()*m.P.length)]:P;m.up?R.stand(m.s,x*a,y*b,P2,q.out?(V?y:x):-(V?y:x)):R.put(m.s,x*a,y*b,P2,x,y)}}},
  /* large, middle and small village flowers in one ground */
  strew(z,L,q={}){const P=mix(L,q.s),e=q.seed||3,G=q.gap??4;if(q.t)q={big:q.big===0?0:700*q.t,mid:1100*q.t,small:1500*q.t,B:q.B};if(q.big!==0)R.scatter(z,{seed:e,gap:G,n:q.big||700,l:(q.B||BIG).map(s=>({s,sym:1,P}))});if(q.mid!==0)R.scatter(z,{seed:e+1,gap:max(2,G-1),n:q.mid||1100,l:[M.r5,M.star,M.four,M.r4].map(s=>({s,sym:1,P}))});if(q.small!==0)R.scatter(z,{seed:e+2,gap:2,n:q.small||1500,l:[M.dia,M.dot,M.bar].map(s=>({s,sym:1,P}))})},
  line(P,c,n=1,busy=1){for(let i=0;i+1<P.length;i++){const[a,b]=P[i],[e,f]=P[i+1],l=max(1,ceil(max(abs(e-a),abs(f-b))));for(let t=0;t<=l;t++){const x=round(a+(e-a)*t/l),y=round(b+(f-b)*t/l);for(let j=0;j<n;j++)for(let k=0;k<n;k++)R.set(x+j-(n>>1),y+k-(n>>1),c,busy)}}},
  line4(P,c,n=1,k){for(const[q,m]of k?[[k,n+2],[c,n]]:[[c,n]])for(const x of[1,-1])for(const y of[1,-1])R.line(P.map(([a,b])=>[x*a,y*b]),q,m)},
  /* borders, from the edge inwards: {w,g ground,f(s,t,P,i),sp:[[sprite,dyes],…],p pitch,co:[sprite,dyes]} */
  frame(L,all){if(!all&&min(HA,HB)*u<125){const i=L.findIndex(q=>q.w>=13);if(i>=0)L=[...L.slice(0,i+1),{w:1,g:p.k},{w:1,g:p.i},{w:1,g:p.k}]} // on an upright sheet only the main stripe stays
   let d0=0;const T=[],J=[];L.forEach((q,n)=>{q.d0=d0;q.H=[HA-d0-q.w,HB-d0-q.w];if(q.p)q.P=q.H.map(H=>{let n=max(1,round((2*H+1)/q.p));if(!(n%2))n+=(2*H+1)/q.p>n?1:-1;return(2*H+1)/n});for(let i=0;i<q.w;i++)T.push(n);d0+=q.w});R.B=d0;R.FA=HA-d0;R.FB=HB-d0;R.E=min(R.FA,(o.W||350)*1.12/u);
   R.each((a,b,i)=>{const da=HA-abs(a),db=HB-abs(b),d=min(da,db);if(d>=d0)return;const q=L[T[max(0,d)]];let c=q.g;const side=db<=da?0:1,cor=da<q.d0+q.w&&db<q.d0+q.w;if(q.f&&!(q.co&&cor&&!q.f.turn)){const v=q.f(side?b:a,max(0,d)-q.d0,q.P?q.P[side]:0,cor,side?HB:HA);if(v)c=v}C[i]=ci(c);Z[i]=9;B[i]=1});
   for(const q of L)if(q.sp){const m=(q.w-1)/2,ea=HA-q.d0-m,eb=HB-q.d0-m;for(const side of[0,1]){const P=q.P[side],n=round((2*q.H[side]+1)/P)-1>>1;for(let i=-n;i<=n;i++){const e=q.sp[abs(i)%q.sp.length];if(!e)continue;const s=round(i*P),f=s<0?-1:1;for(const z of[1,-1])side?R.put(e[0],-z*ea,s,e[1],z,f,1):R.put(e[0],s,-z*eb,e[1],f,z)}}
    if(q.co)for(const x of[1,-1])for(const y of[1,-1])R.put(q.co[0],x*ea,y*eb,q.co[1],-x,-y)}},
  /* centres of a chain of figures along the carpet */
  chain(P){const m=max(1,round(R.FA/P-.5)),q=R.FA/(m+.5);return{P:q,m,at:Array.from({length:2*m+1},(_,i)=>round((i-m)*q)),near:a=>max(-m,min(m,round(a/q)))}},
  done(ab=.02){const r=rng(17),n=2*HA+2,W=Array.from({length:ceil(n/9)+4},()=>r()*2-1),U=Array.from({length:ceil(n/47)+4},()=>r()*2-1),L=new Float32Array(n+2);for(let i=0;i<n;i++){const v=(A,t)=>{const k=floor(t),q=t-k,s=q*q*(3-2*q);return A[k]*(1-s)+A[k+1]*s};L[i]=1+ab*(v(W,i/9)*.7+v(U,i/47)*1.3)}
   const c=cnv(nx,ny),x=ctx(c),im=x.createImageData(nx,ny),O=new Uint32Array(im.data.buffer);R.each((a,b,i)=>{const s=C[i],m=L[min(n,max(0,a+HA))]*(1+((i*2654435761>>>27)-15.5)*.0011);const q=v=>{v*=m;return v>255?255:v|0};O[i]=(255<<24|q(s>>>16&255)<<16|q(s>>>8&255)<<8|q(s&255))>>>0});x.putImageData(im,0,0);g.save();g.imageSmoothingEnabled=false;g.drawImage(c,ox,oy,nx*u,ny*u);g.restore()}};
 return R};
/* --- narrow stripes --- */
const ln=(c,w=1)=>({w,g:c}),
 teeth=(c1,c2,w=4,p=6)=>({w,g:c1,f:(s,t)=>tri(s,p)*(w)>t+.4?c2:c1}),
 bars=(L,w=3,n=3)=>({w,g:L[0],f:(s,t)=>L[floor(mod(abs(s)+t,n*L.length)/n)]}),
 dots=(g,L,w=5,p=6)=>({w,g,f:(s,t,P,c)=>{const k=round(s/p),x=s-k*p,y=t-(w-1)/2;return abs(x)+abs(y)<=(w-1)/2-1+.01?abs(x)+abs(y)<1&&w>4?L[L.length-1]:L[abs(k)%max(1,L.length-1)]:g}}),
 zig=(g,c,k,w=7,p=12,b)=>({w,g,f:(s,t)=>{const e=tri(s,p)*(w-2),d=t-e;return d>=0&&d<2?c:d>=-1&&d<3?k:b&&d<0?b:g}}),
 sqs=(g,L,w=5,p=6)=>({w,g,f:(s,t)=>{const k=round(s/p),x=abs(s-k*p),y=abs(t-(w-1)/2);return max(x,y)<=(w-3)/2?(max(x,y)<1?g:L[abs(k)%L.length]):g}}),
 /* at the end of a side the stem stands in the middle of its stripe, so in the corner it need only go straight on and turn */
 turns=f=>Object.assign(f,{turn:1}),
 vine=(c,k,w,amp=.6)=>turns((s,t,P,cor)=>{const e=cor?0:(tri(s,P*2)-.5)*2*amp*(w/2),d=t-(w-1)/2-e;return abs(d)<=1?c:abs(d)<=2?k:0}),
 cross=(c,k,w,amp=.6)=>(s,t,P)=>{const e=(tri(s,P*2)-.5)*2*amp*(w/2),y=t-(w-1)/2,d=min(abs(y-e),abs(y+e));return d<=.8?c:d<=1.8?k:0};
const st=(v,n)=>floor(abs(v)/n)*n; // climb in steps of n
/* --- woven words and finely drawn figures: drawn with the pen, then tied knot by knot --- */
const WV=new Map();
const wsp=(n,H,c='a',sw=.045)=>{const key=n+H+c+sw;let r=WV.get(key);if(r)return r;const q=WOVEN[n],k=H/q.h,w=ceil(q.w*k+2)|1,h=ceil(H+2)|1,x=ctx(cnv(w,h));x.translate((w-q.w*k)/2,(h-H)/2);x.scale(k,k);const P=new Path2D(q.d);x.fill(P);x.lineWidth=q.h*sw;x.lineJoin='round';x.stroke(P);const D=x.getImageData(0,0,w,h).data,d=[];for(let i=0;i<w*h;i++)d.push(D[i*4+3]>118?c:0);WV.set(key,r={w,h,d});return r};
const NUM=['M5 1C1 1 1 15 5 15C9 15 9 1 5 1Z','M2.5 4L5.5 1.5V15M2.5 15H8.5','M1.5 4.5C1.5 0 8.5 0 8.5 4.5C8.5 8 3 11 1.5 14.7H9','M1.5 3.5C2.5 0 8.3 .4 8.3 4.3C8.3 7 6 7.6 4.3 7.6C6.5 7.6 8.8 8.6 8.8 11.4C8.8 16 2 16 1.2 12.2','M6.8 15V1.3L1 10.8H9.3','M8.3 1.2H2.8L2.2 7.3C4.5 5.8 8.8 6.3 8.8 10.6C8.8 16 2 16 1.2 12.3','M8.2 2.6C4 -.5 1.2 5 1.2 10.2C1.2 16.5 8.8 16.2 8.8 10.8C8.8 6 2.5 6 1.4 10','M1.2 1.2H8.8C5.5 6 4.3 10 4 15','M5 7.6C.6 7 1 1 5 1C9 1 9.4 7 5 7.6C.2 8.2 .4 15 5 15C9.6 15 9.8 8.2 5 7.6Z','M1.8 13.4C6 16.5 8.8 11 8.8 5.8C8.8 -.5 1.2 -.2 1.2 5.2C1.2 10 7.5 10 8.6 6'];
const num=(n,H)=>{const t=[...String(n)],k=H/16,w=ceil(t.length*11*k)|1,h=ceil(H+2)|1,x=ctx(cnv(w,h));x.translate(k*.5,1);x.scale(k,k);x.lineWidth=2.3;t.forEach(c=>{x.stroke(new Path2D(NUM[c]));x.translate(11,0)});const D=x.getImageData(0,0,w,h).data,d=[];for(let i=0;i<w*h;i++)d.push(D[i*4+3]>118?'a':0);return{w,h,d}};
/* take small loose figures away from a place, whole, so that none is left cut */
const wipe=(R,a0,a1,b0,b1,gc,lim=330)=>{const G=ci(gc),seen=new Set();for(let a=round(a0);a<=a1;a++)for(let b=round(b0);b<=b1;b++){const i=R.at(a,b);if(i<0||R.C[i]==G||seen.has(i)||R.Z[i]==9)continue;const Q=[[a,b]],I=[i];seen.add(i);for(let n=0;n<Q.length&&n<=lim;n++)for(let x=-1;x<2;x++)for(let y=-1;y<2;y++){const A=Q[n][0]+x,B=Q[n][1]+y,k=R.at(A,B);if(k>=0&&!seen.has(k)&&R.C[k]!=G&&R.Z[k]!=9){seen.add(k);Q.push([A,B]);I.push(k)}}if(Q.length<=lim)for(const k of I)R.C[k]=G}};
/* a figure drawn with the pen in flat dyes between x0,y0 and x1,y1 (in knots); each knot takes the dye that covers most of it */
const pic=(x0,y0,x1,y1,pal,fn)=>{x0=floor(x0);y0=floor(y0);x1=ceil(x1);y1=ceil(y1);const w=x1-x0+1,h=y1-y0+1,x=ctx(cnv(w*3,h*3));x.scale(3,3);x.translate(.5-x0,.5-y0);x.lineJoin='round';x.lineCap='round';
 const shp2=(P,f,k,lw=1)=>{if(k){x.strokeStyle=k;x.lineWidth=lw*2;x.stroke(P)}if(f){x.fillStyle=f;x.fill(P)}},poly=(q,z)=>{const P=new Path2D();q.forEach(([a,b],i)=>i?P.lineTo(a,b):P.moveTo(a,b));if(z)P.closePath();return P};
 const D={x,pg:(q,f,k,lw)=>shp2(poly(q,1),f,k,lw),sp:(s,f,k,lw)=>shp2(new Path2D(s),f,k,lw),ci:(a,b,r,f,k,lw)=>{const P=new Path2D();P.arc(a,b,r,0,TAU);shp2(P,f,k,lw)},el:(a,b,r,q,t,f,k,lw)=>{const P=new Path2D();P.ellipse(a,b,r,q,t,0,TAU);shp2(P,f,k,lw)},
  ln:(q,c,lw=1,k)=>{const P=typeof q=='string'?new Path2D(q):poly(q);if(k){x.strokeStyle=k;x.lineWidth=lw+2;x.stroke(P)}x.strokeStyle=c;x.lineWidth=lw;x.stroke(P)},
  fl:(a,b,r,n,A,B,C,k)=>{for(let j=k?0:1;j<2;j++)for(let i=0;i<n;i++){const t=i*TAU/n;D.ci(a+cos(t)*r*.58,b+sin(t)*r*.58,r*(n>6?.34:.42)+(j?0:1),j?(i%2?B:A):k)}D.ci(a,b,r*.36,C)},
  at:(a,b,sx,sy,r,f)=>{x.save();x.translate(a,b);x.rotate(r||0);x.scale(sx,sy);f(D);x.restore()}};fn(D);
 const L=pal.map(ci),near=new Map(),px=new Uint32Array(x.getImageData(0,0,w*3,h*3).data.buffer),d=new Uint32Array(w*h),cn=new Uint8Array(L.length+1),ch=v=>[v&255,v>>>8&255,v>>>16&255];
 const nr=v=>{if((v>>>24)<128)return L.length;v=(v|0xff000000)>>>0;let r=near.get(v);if(r===undefined){const q=ch(v);let m=1e9;L.forEach((l,i)=>{const e=ch(l),z=(e[0]-q[0])**2+(e[1]-q[1])**2+(e[2]-q[2])**2;if(z<m){m=z;r=i}});near.set(v,r)}return r};
 for(let j=0,n=0;j<h;j++)for(let i=0;i<w;i++,n++){let m=0,b=-1;cn.fill(0);for(let y=0;y<3;y++)for(let z=0;z<3;z++){const c=nr(px[(j*3+y)*w*3+i*3+z]),e=c==L.length?.9:1;cn[c]++;if(cn[c]*e>m){m=cn[c]*e;b=c}}if(b<L.length)d[n]=L[b]}
 return{x0,y0,w,h,d}};
/* lay such a figure: its own 0,0 comes to a,b */
const lay=(R,q,a,b,fa=1,fb=1,tr=0,z=0)=>{a=round(a);b=round(b);for(let j=0,n=0;j<q.h;j++)for(let i=0;i<q.w;i++,n++){const c=q.d[n];if(!c)continue;const x=q.x0+i,y=q.y0+j,k=R.at(a+fa*(tr?y:x),b+fb*(tr?x:y));if(k>=0&&(z||R.Z[k]!=9)){R.C[k]=c;if(R.Z[k]!=9)R.Z[k]=8}}};
const lay4=(R,q,z)=>{for(const x of[1,-1])for(const y of[1,-1])lay(R,q,0,0,x,y,0,z)};

/* ------------------------------------------------ 1 Kelardasht */
designs['kelardasht']={fa:'کلاردشت',en:'Kelardasht',from:'Kelardasht',type:'kelardasht',like:['https://goljaam.icsa.ir/article-1-376-fa.pdf','https://dingo.gallery/product/large-persian-kurdish-kelardasht-rug-10-ft-3-in-by-6-ft-6-in/','https://www.rugrabbit.com/node/158151','https://dingo.gallery/product/kurdish-kelardasht-rug-6-ft-5-in-by-4-ft-5-in/','https://www.davidduggleby.com/auctions/2040/The-Furnishings-Sale-Furniture-Interiors-Clocks/35295/'],tone:['copper','red','red','brown','red'],
 dyes:[{k:'#160F18',f:'#11152F',g:'#7A2C0A',t:'#88380F',u:'#6A2407',d:'#11152F',a:'#E3D6B8',b:'#B98436',c:'#62709B',s:'#3E6B4A',t2:'#7C93B4',i:'#EAE3D3'},
  {k:'#14121C',f:'#6E1A1C',g:'#9A2C28',t:'#A83A33',u:'#85231F',d:'#1F2A4A',a:'#E6DCC4',b:'#6F8FA6',c:'#C99A3C',s:'#2F6146',t2:'#3A5A86',i:'#EFE6D2'},
  {k:'#17121A',f:'#701A1D',g:'#9A2C28',t:'#A93A31',u:'#84231F',d:'#1F2A4A',a:'#E6DCC4',b:'#C99A3C',c:'#5B7096',s:'#2F6146',t2:'#A98458',i:'#EFE6D2'},
  {k:'#1B1413',f:'#5E1719',g:'#9A2C28',t:'#A73A33',u:'#85231F',d:'#26201E',a:'#A98458',b:'#C99A3C',c:'#3A5A86',s:'#7C876B',t2:'#C8682E',i:'#E6DCC4'},
  {k:'#1A1012',f:'#641719',g:'#92261F',t:'#A03228',u:'#741A18',d:'#443B2A',a:'#EADFC2',b:'#C23A20',c:'#1F2138',s:'#4E4A32',t2:'#A98458',i:'#F0E6CC'}],
 draw:function*(g,w,h,p,o){if(o.v==4){yield*kel4(g,w,h,p,o);return}const v=o.v,R=loom(g,w,h,p,o,1.4),big=R.HB>140;R.paint(()=>p.g);yield;
  const an=(L)=>L.map(c=>({a:c,b:c==p.i||c==p.a?p.g:p.i,c:c==p.b?p.d:p.b,d:p.b,e:c==p.d?p.i:p.k}));
  if(v==0){
   const F=(a,b,c)=>({a,b,c});
   R.frame([ln(p.k),teeth(p.g,p.b,4,8),ln(p.k),{w:17,g:p.c,p:19,f:cross(p.i,p.d,17,.62),sp:[[ol(M.r6),F(p.s,p.i,p.b)],[ol(M.r6),F(p.b,p.g,p.i)],[ol(M.r6),F(p.g,p.b,p.i)]],co:[ol(M.r7),F(p.i,p.b,p.g)]},ln(p.k),dots(p.a,[p.g,p.c,p.s,p.d],7,8),ln(p.k),ln(p.b)]);yield;
   const{FA,FB,E}=R,A=E*.95,A1=A*.6,H=FB*.74,ins=(a,b)=>st(b,3)/H+max(0,st(a,3)-A1)/(A-A1)<=1;
   // the twisted cords beside the hexagon
   for(const y of[1,-1]){const b0=(H+FB)/2;for(let a=-floor(A1*.98);a<=A1*.98;a++){const m=round(tri(a,16)*4)-2;for(const[e,c]of[[m,p.i],[-m,p.b]]){R.set(a,y*(b0+e),c,1);R.set(a,y*(b0+e+1),p.k,1)}}}
   const tooth=(a,b,d)=>mod(floor((abs(a)+abs(b))/2),3)<2-(d>2?1:0)?p.i:p.d;
   R.shape(ins,{o:[[1,p.k]],i:[[1,p.k],[4,tooth],[1,p.d],[2,p.s],[1,p.k]],fill:p.d,z:2});yield;
   const m=H*(big?.5:.6);R.shape((a,b)=>st(a,4)+st(b,4)<=m*1.25&&abs(b)<=m&&abs(a)<=m*1.1,{i:[[1,p.k],[2,p.i],[1,p.k],[1,p.b]],o:[[1,p.k]],fill:p.g,z:3});
   R.shape((a,b)=>abs(a)<m*.45&&abs(a)*.6+abs(b)<m*.5,{i:[[1,p.k]],fill:(a,b)=>abs(abs(a)-m*.16)<2.5?p.b:p.a,z:4});R.put4(M.dia,m*.7,0,{a:p.i,b:p.b,c:p.k});R.put4(M.dia,0,m*.72,{a:p.i,b:p.b,c:p.k});
   // the rolling pin and the feathered bar
   const a1=m*1.36+(A-m*1.36)*.12,a2=m*1.36+(A-m*1.36)*.24,hb=round(H*.56);for(const x of[1,-1]){R.line([[x*a1,-hb],[x*a1,hb]],p.i,3);R.line([[x*a1,-hb+6],[x*a1,hb-6]],p.b,1);R.line([[x*a2,-hb],[x*a2,hb]],p.t2,3);
    for(const y of[1,-1]){R.shape((a,b)=>{const e=hb+7-b*y;return e>=0&&e<8&&abs(a-x*a1)<=e*.7},{i:[[1,p.k]],fill:p.b});for(let i=0;i<4;i++){const b=hb-i*7;R.line([[x*a2,y*b],[x*(a2+5),y*(b+5)]],p.b,2);R.line([[x*a2,y*b],[x*(a2-5),y*(b+5)]],p.i,2)}for(let i=1;i<4;i++)R.put(M.dot,x*(a1-5),y*i*hb/4.2,{a:p.s,b:p.i})}}yield;
   // the great fan on a blue stem, pointing outwards
   const a3=a2+(A-a2)*.13,L=(A-a2)*(big?.55:.44),Hf=min(H*.62,L*.72),q=(a,b)=>[abs(a)-a3,abs(b)];R.line4([[a2+3,0],[a3+4,0]],p.c,3);
   R.shape((a,b)=>{const[x,y]=q(a,b);if(x<0||x>L)return 0;const W=x<L*.55?(x/L/.55)**.7:1-(x/L-.55)/.45;return y<=Hf*W*(1-.16*mod(st(x,1),8)/8)+1},{o:[[1,p.k]],i:[[1,p.k],[3,p.i],[1,p.k]],fill:(a,b)=>{const[x,y]=q(a,b),r=y/(Hf*.97)/(x<L*.55?max(.1,(x/L/.55)**.7):max(.1,1-(x/L-.55)/.45));return r<.12?p.c:r<.2?p.k:r<.42?p.b:r<.5?p.k:mod(x+st(y,2),9)<2?p.b:p.g},z:5});
   R.scatter(2,{seed:4,gap:3,n:900,l:[{s:ol(M.goat),up:1,P:an([p.i,p.t2,p.b])},{s:ol(M.bird),up:1,P:an([p.s,p.i,p.b,p.t2])},{s:star8(5),sym:1,P:[{a:p.t2,b:p.i,c:p.g},{a:p.b,b:p.g,c:p.i},{a:p.s,b:p.i,c:p.g}]}]});
   R.scatter(2,{seed:7,gap:2,n:1500,l:[{s:M.dia,sym:1,P:[{a:p.b,b:p.g,c:p.i},{a:p.t2,b:p.i,c:p.g}]},{s:M.dot,sym:1,P:[{a:p.s,b:p.i},{a:p.b,b:p.i},{a:p.g,b:p.i}]}]});yield;
   R.scatter(1,{seed:9,gap:3,l:[{s:ol(M.ibex),up:1,P:an([p.i,p.b,p.d])},{s:ol(M.bird),up:1,P:an([p.i,p.b,p.t2])},{s:M.r5,sym:1,P:[{a:p.b,b:p.i,c:p.d},{a:p.t2,b:p.i,c:p.b}]}]});R.scatter(1,{seed:2,gap:2,n:900,l:[{s:M.dia,sym:1,P:[{a:p.b,b:p.d,c:p.i},{a:p.i,b:p.s,c:p.b}]}]})}
  if(v==1||v==3){
   const F=(a,b,c)=>({a,b,c}),n=v==3;
   R.frame(n?[ln(p.k,2),dots(p.d,[p.b,p.t2,p.i],5,7),ln(p.k),{w:17,g:p.a,p:18,sp:[[ol(loz(7,[[.3,'c'],[.6,'b'],[1,'a']])),F(p.d,p.i,p.g)],[ol(star8(6)),F(p.g,p.b,p.d)]],co:[ol(M.star6),F(p.d,p.b,p.g)],f:(s,t,P)=>abs(t-8)<=1&&abs(t-8)<1?p.d:0},ln(p.k),teeth(p.d,p.i,4,6),ln(p.k)]:
    [ln(p.k),teeth(p.g,p.d,4,8),ln(p.k),{w:17,g:p.d,p:18,f:vine(p.c,p.k,17,.7),sp:[[ol(M.paw),F(p.i,p.g,p.c)],[ol(M.r6),F(p.g,p.b,p.i)],[ol(M.paw),F(p.b,p.g,p.i)],[ol(M.r6),F(p.i,p.g,p.d)]],co:[ol(M.r7),F(p.c,p.i,p.g)]},ln(p.k),bars([p.i,p.g,p.i,p.d],3,3),ln(p.k)]);yield;
   const{FA,FB,E}=R,A=E*(n?.56:.6),H=FB*(n?.72:.66),cut=n?.42:.3,ins=k=>(a,b)=>{const x=st(a,5)/(A*k),y=st(b,5)/(H*k);return y<=1&&x<=1&&x*(1-cut)+y*cut*1.5<=(1-cut)+.02+(n?.12:0)&&x+y*.62<=1.12};
   R.shape(ins(1),{o:[[1,p.k]],i:[[1,p.k],[2,p.i],[1,p.k],[3,n?p.b:p.g],[1,p.k]],fill:p.d,z:2});
   // latch hooks grow out of the edge
   const hk=ol(S('..aaaa/..a..a/..a.../..aa../aaa..../aa....')),P0=[];{let last=-9;for(let b=4;b<H-2;b++){let a=0;while(ins(1)(a+1,b))a++;if(b-last>=12){last=b;P0.push([a+5,b])}}}P0.forEach(([a,b],i)=>R.put4(hk,a,b,{a:i%2?p.i:(n?p.b:p.b)}));yield;
   R.shape(ins(.7),{i:[[1,p.k],[1,p.c],[1,p.k]],fill:n?p.a:p.g,z:3});R.shape(ins(.42),{i:[[1,p.k],[2,p.i],[1,p.k]],fill:n?p.g:p.d,z:4});R.shape(ins(.16),{i:[[1,p.k]],fill:p.b,z:5});
   // pendants
   const a4=A+13;R.put4(ol(M.horn),a4,0,{a:n?p.b:p.i},1);
   R.strew(2,n?[p.b,p.i,p.g,p.c]:[p.i,p.g,p.c,p.b],{seed:4,s:p.s});R.strew(3,n?[p.g,p.d,p.i,p.c]:[p.i,p.d,p.c,p.b],{seed:5,s:p.s});R.strew(4,n?[p.i,p.b,p.d]:[p.i,p.g,p.c,p.b],{seed:8,s:p.s});R.put(M.star6,0,0,F(p.i,p.g,p.b));yield;
   if(!n){R.scatter(1,{seed:21,gap:5,n:700,l:[{s:ol(M.peacock),up:1,P:[{a:p.d,b:p.c,c:p.t2,d:p.c,e:p.i},{a:p.i,b:p.g,c:p.b,d:p.c,e:p.k}]}]});R.scatter(1,{seed:11,gap:5,turn:1,n:2500,l:[M.ibex,M.ram,M.oryx].map(s=>({s:ol(s),up:1,P:an([p.i,p.d,p.b])}))});R.scatter(1,{seed:12,gap:4,n:1500,l:[M.bird,M.goat].map(s=>({s:ol(s),up:1,P:an([p.b,p.d,p.c,p.i])}))});R.scatter(1,{seed:3,gap:3,n:1500,l:[{s:M.dia,sym:1,P:[F(p.c,p.d,p.i),F(p.i,p.d,p.c)]},{s:M.bud,sym:0,P:[{a:p.i,b:p.c,s:p.s}]}]})}
   else{R.scatter(1,{seed:14,gap:4,vary:1,turn:1,n:2500,l:[M.deer,M.ram,M.goat].map(s=>({s:ol(s),up:1,P:an([p.d,p.a,p.c,p.s,p.b,p.t2])}))});R.scatter(1,{seed:15,gap:3,vary:1,n:1800,l:[{s:ol(M.bird),up:1,P:an([p.i,p.c,p.s,p.t2])},{s:M.tulip,up:1,P:[{a:p.b,b:p.i,s:p.s},{a:p.i,b:p.c,s:p.d},{a:p.t2,b:p.i,s:p.d}]}]});R.scatter(1,{seed:3,gap:3,n:1200,vary:1,l:[{s:M.dot,sym:1,P:[F(p.b,p.i),F(p.i,p.c),F(p.s,p.i)]}]})}}
  if(v==2){
   const F=(a,b,c)=>({a,b,c});R.frame([ln(p.k),teeth(p.d,p.b,4,6),ln(p.k),{w:15,g:p.d,p:17,sp:[[ol(loz(6,[[.34,'c'],[.67,'b'],[1,'a']])),F(p.i,p.g,p.b)],[ol(M.star6),F(p.b,p.d,p.g)],[ol(loz(6,[[.34,'c'],[.67,'b'],[1,'a']])),F(p.g,p.i,p.d)]],co:[ol(M.star6),F(p.i,p.g,p.d)]},ln(p.k),bars([p.i,p.g,p.i,p.d],3,3),ln(p.k)]);yield;
   const{FA,FB}=R,c=R.chain(210/R.u),A=c.P*.47,H=FB*.6,q=a=>a-c.near(a)*c.P,oc=k=>(a,b)=>{const x=st(q(a),4)/(A*k),y=st(b,4)/(H*k);return max(x,y,(x+y)/1.42)<=1};
   R.shape(oc(1),{o:[[1,p.k]],i:[[1,p.k],[3,p.i],[1,p.k],[2,p.b],[1,p.k]],fill:p.d,z:2});yield;
   // two rows of hooks that turn towards the centre
   const hk=S('.aaaaaaa/aaaaaaaa/aa....aa/aa....aa/aa..aaaa/aa..aaa./aa....../aaaa..../.aaa....'),row=(k,col,pal)=>{const n1=max(1,round(H*k*.56/12));c.at.forEach(m=>{for(const x of[1,-1])for(const y of[1,-1]){for(let i=0;i<n1;i++){const b=(i+.5)*12;R.put(hk,m+x*(A*k-3),y*b,{a:i%2?pal[1]:pal[0]},x,y)}const n2=max(1,round(A*k*.46/12));for(let i=0;i<n2;i++)R.put(hk,m+x*(i+.5)*12,y*(H*k-3),{a:i%2?pal[0]:pal[1]},x,y,1)}})};
   row(.83,0,[p.i,p.b]);R.shape(oc(.62),{o:[[1,p.k]],i:[[1,p.k],[1,p.i],[1,p.k]],fill:p.g,z:3});row(.48,0,[p.i,p.d]);R.shape(oc(.3),{i:[[1,p.k],[2,p.i],[1,p.k]],fill:p.d,z:4});const ss=ol(star8(max(6,round(min(A,H)*.17)),[[.3,'a'],[.5,'c'],[.75,'b'],[1,'a']]));c.at.forEach(m=>R.put(ss,m,0,F(p.b,p.g,p.i)));yield;
   // the long-horned antelopes face the medallions
   const ory=ol(M.oryx),b0=(H+FB)/2+1;c.at.forEach((m,i)=>{for(const y of[1,-1])for(const x of[1,-1])R.stand(ory,m+x*c.P*.24,y*b0,an([p.i,p.d,p.b])[mod(i+(x>0?1:0)+(y>0?1:0),2)],R.V?-y:-x)});
   R.scatter(1,{seed:6,gap:3,n:1500,l:[{s:M.star,sym:1,P:[F(p.b,p.d,p.i),F(p.i,p.d,p.b)]},{s:M.four,sym:1,P:[F(p.i,p.b,p.d)]}]});R.scatter(1,{seed:8,gap:2,n:1500,l:[{s:M.dia,sym:1,P:[F(p.d,p.b,p.i),F(p.b,p.d,p.i)]},{s:M.dot,sym:1,P:[F(p.i,p.d)]}]})}
  yield;R.done();yield}};
/* ------------------------------------------------ 2 Sangsar: niches, columns and cypresses, half of them in undyed wool */
Object.assign(M,{lamp:S('....a/...aa/....b/...bb/..bbb/.bbbb/bbcbc/bbbbb/.bbbb/..bbb/...ab/..aaa/....b/....a','h'),
 spray:S('a..a..a/.a.a.a./..aaa../b..a..b/.b.a.b./..bab../...a...'),lilac:S('...a.../..aba../.abaab./aababaa/.baabab/.abaab./..aba../..bab../...a.../...b...'),
 date:S('a..aaa..a/.aa.a.aa./aa.aaa.aa/a.aa.aa.a/...bab.../....b..../....b..../....b..../...bbb...'),bigdrop:S('.......a/......aa/.....aab/......bb/.....bbc/...bbbbb/.bbcbbcb/bbbbbbbb/.aaaaaaa/bbbbbbbb/.bcbbcbb/..bbbbbb/a..a..a./a..a..a./b..b..b.','h'),
 scr:S('..aaaa...../.a....a..../a..aa..a..b/a.a..a.a.bb/a.a....a..b/.a.aaaa..aa/..a.....aa./...aaaaa...')});
const cyp=(rx,ry,k=1.9,L=[[1,'k'],[1,'a'],[1,'k']],n=8)=>shp(rx,ry,(x,y)=>{const t=(y+ry)/(2*ry);return t>=0&&t<=1&&abs(x)<=rx*sin(PI*t**k)**.85+.3},L,(x,y)=>mod(x+y,n)==0||mod(x-y,n)==0?'k':abs(mod(x+y+n/2,n)-n/2)<2&&abs(mod(x-y+n/2,n)-n/2)<2?'c':'b');
designs['sangsar']={fa:'سنگسر',en:'Sangsar',from:'Sangsar',type:'sangsar',like:['https://goljaam.icsa.ir/article-1-793-fa.pdf','https://goljaam.icsa.ir/article-1-793-fa.pdf','https://goljaam.icsa.ir/article-1-793-fa.pdf','https://goljaam.icsa.ir/article-1-793-fa.pdf','https://goljaam.icsa.ir/article-1-793-fa.pdf'],tone:['red','navy','ivory','brown','ivory'],
 dyes:[{k:'#1E1420',f:'#701F19',g:'#A8382C',t:'#B84A3A',u:'#8E2C22',d:'#2A2030',a:'#E9DCC2',b:'#D98C7E',c:'#4F6D8C',s:'#7E8E76',t2:'#A79A55',i:'#F0E6D0'},
  {k:'#0E1020',f:'#1C2036',g:'#1C2036',t:'#283050',u:'#141729',d:'#5A2420',a:'#C8454E',b:'#E09AA0',c:'#E8DDC4',s:'#6F8A5A',t2:'#8A5F3C',i:'#EDE3CC'},
  {k:'#2B2522',f:'#4A3930',g:'#C9AC90',t:'#D3B99F',u:'#B99A7C',d:'#5B4A43',a:'#E9E1D0',b:'#A8835F',c:'#857A70',s:'#8C7762',t2:'#4A3226',i:'#EFE8DA'},
  {k:'#241A16',f:'#4A3024',g:'#A17A63',t:'#AE8871',u:'#906A54',d:'#3B2A24',a:'#D9CDBB',b:'#857A70',c:'#5E4538',s:'#4A372E',t2:'#C3AB92',i:'#EAE1D2'},
  {k:'#231A1A',f:'#4A3428',g:'#DDD0B6',t:'#E8DDC7',u:'#CCBD9F',d:'#4A3A2C',a:'#A23C38',b:'#94714C',c:'#2C5C78',s:'#4C6E4C',t2:'#CC6E3C',i:'#F0E7D3'}],
 draw:function*(g,w,h,p,o){if(o.v==4){yield*san4(g,w,h,p,o);return}const v=o.v,R=loom(g,w,h,p,o,1,v!=2);R.paint(()=>p.g);
  const box=(x0,x1,y0,y1,c,k)=>{for(let y=round(y0);y<=y1;y++)for(let x=round(x0);x<=x1;x++)R.set(x,y,k&&(x<=x0+.5||x>=x1-.5||y<=y0+.5||y>=y1-.5)?k:c,1)};
  const bez=(P,c,n,k,at,step=7)=>{const Q=[],[A,B,C]=P;for(let i=0;i<=24;i++){const t=i/24,u=1-t;Q.push([u*u*A[0]+2*u*t*B[0]+t*t*C[0],u*u*A[1]+2*u*t*B[1]+t*t*C[1]])}if(k)R.line(Q,k,n+2);R.line(Q,c,n);if(at)for(let i=3,e=0;i<=24;i+=step,e++)at(Q[i][0],Q[i][1],e,i==24)};
  if(v==2){
   R.frame([ln(p.k,2),ln(p.a),ln(p.b,2),ln(p.a),{w:23,g:p.k,p:25,f:vine(p.b,p.t2,23,.6),sp:[[M.r7,F(p.a,p.b,p.k)],[M.palm,F(p.b,p.a,p.d,p.c)]],co:[M.r8,F(p.a,p.b,p.k)]},ln(p.a),dots(p.b,[p.k,p.d,p.a],7,8),ln(p.a),ln(p.k)]);yield;
   const{FA,FB,E}=R,A=min(FA,E+10),r0=FB*.72,ins=(a,b)=>{const x=A-abs(a),y=FB-abs(b),s=x+y*.92-r0*.95;const cu=7*abs(sin((x-y)*PI/27));return y>11&&x>3&&s>-cu+4};
   R.shape(ins,{i:[[1,p.k],[2,p.i],[1,p.d]],z:2});R.paint((a,b,z)=>z==1?p.d:0,3);yield;
   R.scatter(3,{seed:4,gap:2,n:1400,l:[{s:M.palm,P:[F(p.a,p.b,p.k,p.c)]},{s:M.r7,sym:1,P:[F(p.a,p.b,p.k),F(p.b,p.a,p.k)]}]});R.scatter(3,{seed:5,gap:1,n:2600,l:[{s:M.scr,P:[F(p.b,p.a),F(p.c,p.b)]},{s:M.r3,sym:1,P:[F(p.a,p.a,p.k),F(p.b,p.b,p.a)]}]});R.scatter(3,{seed:6,gap:1,n:3000,l:[{s:M.dot,sym:1,P:[F(p.b,p.a),F(p.c,p.a)]}]});yield;
   // the small round medallion
   const m=FB*.27;R.shape((a,b)=>hypot(a,b)<m*(.9+.1*abs(cos(atan2(b,a)*4))),{i:[[1,p.k],[2,p.a],[1,p.k]],fill:p.t2});for(let i=0;i<8;i++)R.put(M.r5,cos(i*TAU/8)*m*.58,sin(i*TAU/8)*m*.58,F(p.a,p.b,p.k));R.put(ros(max(8,round(m*.3)),12),0,0,F(p.a,p.g,p.b));
   // the cypress shaped like a vase, wrapped by two leafy branches; its tip looks outwards
   const c0=min(A*.52,A-r0*.55),L=min(A*.3,FB*.8),W=L*.52,q=a=>(abs(a)-c0)/L;
   R.shape((a,b)=>{const t=q(a);return t>-.78&&t<.7&&abs(b)<=W*.62*sin(PI*((t+.8)/1.5)**.72)**.8},{o:[[1,p.a]],i:[[2,p.k],[1,p.b],[1,p.k]],fill:(a,b)=>{const x=abs(a)-c0,s=mod(x+abs(b),12),z=mod(x-abs(b),12);return s<1||z<1?p.b:abs(s-6)+abs(z-6)<3?p.a:abs(s-6)+abs(z-6)<5?p.c:p.t2}});
   for(const x of[1,-1])for(const y of[1,-1]){const P=(t,b)=>[x*(c0+t*L),y*b*W],lf=(X,Y,e)=>{const s=[M.r4,M.leaf][e%2];R.put(s,X,Y+y*4,e%2?F(p.t2,p.b):F(p.t2,p.a,p.b),x,y);R.put(M.leaf,X,Y-y*3,F(p.k,p.c),-x,y)};bez([P(-.72,0),P(-.85,1.5),P(.1,1.02)],p.t2,2,0,lf,4);bez([P(.1,1.02),P(.75,.75),P(1,0)],p.t2,2,0,lf,4);bez([P(-.72,.05),P(-1.05,.4),P(-1,1.05)],p.t2,2,0,(X,Y,e,z)=>z&&R.put(M.r6,X,Y,F(p.t2,p.b,p.a)),21)}
   for(const x of[1,-1])R.put(M.palm,x*(c0+L*1.2),0,F(p.t2,p.b,p.a,p.c),1,-x,1);
   yield;R.done(.03);yield;return}
  R.m2=1;const LIL=shp(5,10,(x,y)=>abs(x)<=5.6*sin(PI*((y+11)/22)**.7),[[1,'k']],(x,y)=>mod(x+2*y,4)<1?'c':mod(x+2*y,4)<2?'b':'a');
  R.frame(v==0?[ln(p.k,2),ln(p.g,3),ln(p.a),{w:23,g:p.d,p:24,f:vine(p.s,p.k,23,.35),sp:[[M.r8,F(p.b,p.g,p.a)],[M.r7,F(p.g,p.b,p.a)]],co:[M.r8,F(p.a,p.b,p.g)]},ln(p.a),ln(p.g,3),bars([p.a,p.c,p.a,p.g],3,3),ln(p.k)]:
   v==1?[ln(p.k,2),dots(p.s,[p.c,p.b,p.d],7,8),ln(p.c),{w:23,g:p.d,p:46,sp:[[shp(20,8,(x,y)=>abs(x)+max(0,abs(y)-4)*2<20&&abs(y)<8-(abs(abs(x)-9)<2?2:0),[[1,'k'],[1,'c'],[1,'k']],(x,y)=>hypot(x,y)<2?'k':hypot(x,y)<5.5?'a':abs(y)<1&&abs(x)<15?'i':abs(abs(x)-11)+abs(y)<3?'b':'g'),{g:p.s,a:p.a,b:p.b,i:p.c,c:p.c}],[shp(20,8,(x,y)=>abs(x)+max(0,abs(y)-4)*2<20&&abs(y)<8-(abs(abs(x)-9)<2?2:0),[[1,'k'],[1,'c'],[1,'k']],(x,y)=>hypot(x,y)<2?'k':hypot(x,y)<5.5?'a':abs(y)<1&&abs(x)<15?'i':abs(abs(x)-11)+abs(y)<3?'b':'g'),{g:p.c,a:p.a,b:p.a,i:p.s,c:p.s}]],co:[M.r8,F(p.c,p.b,p.a)]},ln(p.c),dots(p.g,[p.a,p.c,p.b],7,8),ln(p.c),ln(p.k)]:
   [ln(p.k,2),teeth(p.a,p.d,5,8),ln(p.k),{w:23,g:p.d,p:27,sp:[[shp(11,6,(x,y)=>abs(x)+max(0,abs(y)-2)<12,[[1,'k'],[1,'a'],[1,'k']],(x,y)=>abs(x)+abs(y)<3?'k':abs(x)<8&&abs(y)<1?'b':'a'),F(p.a,p.c)],[star8(8,[[.25,'c'],[.45,'k'],[1,'a']]),F(p.t2,p.b,p.a)]],co:[M.star6,F(p.a,p.c,p.k)]},ln(p.k),teeth(p.d,p.a,5,8),ln(p.t2),ln(p.k)]);yield;
  const{FA,FB}=R,n0=v==0?64:212,j=max(0,v==0?round((FA/n0-2)/3):round(FA/n0-.5)),n=v==0?FA/(2+3*j):FA/(2*j+1),P=v==0?3*n:2*n,yc=-FB*(v==0?.42:.5),near=a=>max(-j,min(j,round(a/P)));
  // which bay a knot stands in: t is -1..1 across it
  const bay=a=>{const x=a-near(a)*P;return abs(x)<=n?x/n:(abs(x)-1.5*n)/(n*.5)};
  const top=a=>{const t=abs(bay(a)),wide=abs(a-near(a)*P)<=n;return v==0?yc-(wide?FB*.44:FB*.34)*(1-st(t*24,3)/24*1)**.62+2:yc-FB*.42*(1-t**1.25)**.8+6*abs(sin(t*PI*(v==1?4:2.5)))};
  R.shape((a,b)=>b>top(a),{only:[1],i:v==0?[[1,p.k],[1,p.a],[1,p.c],[1,p.k]]:[[1,p.k],[2,v==1?p.t2:p.i],[1,p.k]],z:2});R.paint((a,b,z)=>z==1?(v==0?p.u:v==1?p.c:p.d):0,3);yield;
  if(v==0){R.scatter(3,{seed:3,gap:1,n:2500,l:[{s:M.r5,sym:1,P:[F(p.a,p.b,p.g)]},{s:M.r4,sym:1,P:[F(p.a,p.c,p.b)]},{s:M.r3,sym:1,P:[F(p.b,p.b,p.a)]}]});R.scatter(3,{seed:4,gap:1,n:2500,l:[{s:M.dot,sym:1,P:[F(p.s,p.a)]}]})}
  else{const Q=v==1?[F(p.a,p.d,p.i),F(p.s,p.a,p.i)]:[F(p.a,p.t2,p.k),F(p.t2,p.a,p.k)];R.scatter(3,{seed:3,gap:2,n:1500,l:[{s:M.r6,sym:1,P:Q},{s:M.r5,sym:1,P:Q}]});R.scatter(3,{seed:4,gap:1,n:4000,l:[{s:M.scr,P:v==1?[F(p.s,p.a),F(p.t2,p.a)]:[F(p.a,p.t2),F(p.b,p.a)]}]});R.scatter(3,{seed:5,gap:1,n:4000,l:[{s:M.dot,sym:1,P:Q},{s:M.r3,sym:1,P:Q}]})}yield;
  const bays=[];for(let k=-j;k<=j;k++)bays.push(round(k*P));const cols=[];for(let k=-j;k<=j;k++)for(const s of[-1,1])if(v==0||k*s<j||1)cols.push(k*P+s*n);
  // columns
  for(const c of new Set(cols.map(round))){const edge=v&&abs(c)>FA-6,x=edge?c-Math.sign(c)*(v==3?17:9):c;
   if(v==0){box(x-4,x+4,yc,FB,p.d,p.k);R.line([[x-3,yc],[x-3,FB]],p.c,1);R.line([[x+3,yc],[x+3,FB]],p.c,1);for(let y=round(yc)+9,e=0;y<FB-14;y+=10,e++)R.put(M.dot,x,y,F([p.a,p.b,p.s][e%3],p.d));for(const[y,z,q,c1]of[[yc-7,9,3,p.s],[yc-3,6,3,p.a],[yc+1,9,3,p.c],[FB-13,7,3,p.a],[FB-9,9,8,p.s]])box(x-z,x+z,y,y+q,c1,p.k)}
   if(v==1){box(x-4,x+4,yc,FB,p.c,p.k);for(let y=round(yc);y<FB;y++){const m=mod(y,14);for(let i=-3;i<=3;i++)if(m<2)R.set(x+i,y,p.k,1);else if(m<6)R.set(x+i,y,mod(i+y,4)<2?p.a:p.t2,1)}for(const[y,z,q,c1]of[[yc-7,8,3,p.a],[yc-3,6,3,p.t2],[FB-10,6,3,p.a],[FB-6,8,5,p.s]])box(x-z,x+z,y,y+q,c1,p.k)}
   if(v==3){box(x-3,x+3,yc,FB,p.d,p.k);for(let y=round(yc);y<FB-34;y++){const e=round(tri(y,22)*14)-7;R.set(x+e,y,p.a,1);R.set(x+e+1,y,p.a,1);R.set(x-e,y,p.k,1)}for(let y=round(yc/11)*11,e=0;y<FB-38;y+=11,e++){if(y<yc+4)continue;const z=e%2?1:-1;R.put(ol(M.r4),x+z*10,y,F(p.a,p.t2,p.d));R.put(M.leaf,x-z*11,y,F(p.d,p.b),z,1)}for(const[y,z,q,c1]of[[yc-6,9,3,p.a],[yc-2,6,3,p.d],[FB-40,8,4,p.a],[FB-35,13,35,p.d]])box(x-z,x+z,y,y+q,c1,p.k);R.put(ol(loz(11,[[.25,'c'],[.45,'k'],[.65,'b'],[.8,'k'],[1,'a']])),x,FB-17,F(p.a,p.t2,p.a))}}yield;
  const chain=(x,y0,y1,s,Q)=>{for(let y=round(y0);y<y1;y++)if(y%3)R.set(x,y,v==1?p.t2:p.a,1);R.put(s,x,y1+(s.h>>1),Q)};
  // what stands in the bays
  const late=[],lr=ol(M.lamp),bouquet=(x,y,H,W)=>{const L=[];for(const[r,k]of[[.5,2],[.78,4],[1.02,6]])for(let i=0;i<=k;i++){const t=(i/k-.5)*2.1;L.push([x+sin(t)*W*r,y-cos(t)*H*r,i+k])}for(const[X,Y]of L)R.line([[x,y+4],[(x+X)/2,(y+Y)/2-3],[X,Y]],v?p.s:p.k,1);for(const[X,Y,e]of L){const s=X<x?-1:1;R.put(M.leaf,(X*.7+x*.3)+s*5,Y*.7+y*.3+3,F(p.s,p.a),s,1);R.put(ol(e%3?M.r7:M.r6),X,Y,[F(p.a,p.b,p.c),F(p.c,p.a,p.b),F(p.b,p.a,p.d)][e%3])}};
  for(const x of bays){
   if(v==0){const V=shp(round(n*.3),round(FB*.2),(X,Y)=>{const t=(Y/round(FB*.2)+1)/2;return abs(X)<=n*.3*(t<.12?.75:t<.2?.6:sqrt(max(0,1-((t-.2)/.8)**2.2))*1.02)},[[1,'k'],[1,'c'],[1,'k']],(X,Y)=>abs(X)+abs(Y+2)<4?'c':abs(abs(X)+abs(Y+2)-8)<1?'b':'a'),yv=FB*.62;R.put(shp(round(n*.4),8,(X,Y)=>abs(X)<=n*.4-(Y+8)*1.3&&Y>-7+4*(1-abs(X)/(n*.4)),[[1,'k'],[1,'a']],'c'),x,yv+FB*.2+3,0);box(x-5,x+5,yv+FB*.2+9,FB-7,p.c,p.k);box(x-n*.3,x+n*.3,FB-7,FB-1,p.s,p.k);R.put(V,x,yv,0);bouquet(x,yv-FB*.21,FB*.5,n*.62);chain(x,-FB*.82,-FB*.62,lr,F(p.a,p.c,p.i))}
   if(v==3){const W=n*.27,H=round(FB*.19),yv=FB-23-H;for(const[a,y,q]of[[1.25,FB-8,7],[1,FB-15,6],[.72,FB-22,6]])box(x-W*a,x+W*a,y,y+q,p.a,p.k);R.put(shp(round(W),H,(X,Y)=>{const t=(Y/H+1)/2;return abs(X)<=W*(t<.1?.72:t<.22?.45:t<.85?sin(PI*((t-.12)/.86)**.75)**.7:.38)},[[1,'k'],[1,'a'],[1,'k']],(X,Y)=>mod(Y,12)<2?'a':mod(Y,12)>5&&mod(X+6,12)-6+abs(mod(Y,12)-8)<2&&abs(mod(X+6,12)-6)<2?'t2':'d'),x,yv,0);
     const r=min(n*.43,FB*.36),y0=yv-H-r*.86;R.shape((a,b)=>hypot(a-x,(b-y0)*.95)<r*(.93+.07*cos(atan2(b-y0,a-x)*18)),{i:[[1,p.k],[2,p.a],[1,p.k]],fill:p.d,z:6});for(const[q,m,s]of[[.72,10,M.r6],[.38,5,M.r6]])for(let i=0;i<m;i++){const t=(i+.5)*TAU/m+PI/2;R.put(ol(s),x+cos(t)*r*q,y0+sin(t)*r*q,i%2?F(p.a,p.t2,p.k):F(p.t2,p.a,p.k))}R.put(ol(M.r8),x,y0,F(p.a,p.b,p.k));for(let i=0;i<10;i++){const t=i*TAU/10+PI/2;R.put(M.dot,x+cos(t)*r*.55,y0+sin(t)*r*.55,F(p.b,p.a))}
     for(const s of[-1,1]){const X=round(x+s*n*.62);chain(X,top(X)+4,yc+FB*.2,ol(M.bigdrop),F(p.a,p.d,p.i))}for(const s of[-1,1])bez([[x,y0-r-12],[x+s*n*.2,y0-r-2],[x+s*n*.4,y0-r-16]],p.d,1,0,(X,Y,e)=>R.put(M.r3,X,Y,F(e%2?p.a:p.d,p.t2,p.a)),5)}
   if(v==1){const yb=FB-15,W=n*.8;
     // the lilac tree
     for(const s of[-1,1]){const B=[[.55,-.62,1,.12],[.38,-.5,.98,-.12],[.2,-.62,.86,-.34],[.02,-.72,.66,-.52],[-.12,-.75,.42,-.62],[.45,-.1,.62,.2],[.3,-.3,.6,-.1]];B.forEach(([y0,yk,xe,ye],i)=>bez([[x,y0*FB],[x+s*W*xe*.62,yk*FB],[x+s*W*xe,ye*FB]],p.t2,i<3?2:1,p.k,(X,Y,e,z)=>{const q=(e+i)%2;for(const d of[-1,1])R.put(M.spray,X+d*5,Y+3+d*2,F(d>0?p.s:T(p.s,-.07),T(p.s,.09)),d,1);if(q||z)late.push([X,Y+11,i%2])},3))}for(const[X,Y,q]of late)R.put(LIL,X,Y,q?F(p.a,p.b,p.c):F(p.b,p.a,p.c));late.length=0;
     box(x-2,x+2,-FB*.42,yb,p.t2,p.k);for(const[dx,dy]of[[0,-.47],[-11,-.4],[11,-.4],[0,-.3],[-9,-.12],[9,-.12],[0,.02]])R.put(LIL,x+dx,dy*FB,F(p.a,p.b,p.c));for(let y=-.24;y<.5;y+=.16)for(const s of[-1,1])R.put(M.spray,x+s*7,y*FB,F(p.s,T(p.s,.08)),s,1);
     // its fence, narrower at the top: the mark of the design
     const f0=yb-FB*.42,f=y=>n*(.24+.07*(y-f0)/(yb-f0));for(const q of[-1,-.5,0,.5,1])R.line([[x+q*f(f0),f0-(q%1?0:4)],[x+q*f(yb),yb]],p.k,5);for(const q of[-1,-.5,0,.5,1])R.line([[x+q*f(f0),f0-(q%1?0:4)],[x+q*f(yb),yb]],p.t2,3);for(const t of[.12,.45,.78]){const y=round(f0+(yb-f0)*t);box(x-f(y)-3,x+f(y)+3,y-2,y+2,T(p.t2,.08),p.k)}
     for(const s of[-1,1]){R.put(ol(x2(M.date)),x+s*n*.6,yb-9,F(p.s,p.t2),s,1);R.put(ol(M.bird),x+s*n*.24,-FB*.66,{a:p.c,b:p.b,c:p.t2,e:p.k},-s,1)}chain(x,top(x)+4,-FB*.79,lr,F(p.a,p.c,p.k))}}
  if(v==1){R.paint((a,b,z)=>z!=9&&b>FB-13?(b<FB-12?p.k:b<FB-11?p.s:T(p.s,-.13)):0,5);for(let a=-floor(FA/12)*12,e=0;a<=FA-3;a+=12,e++)R.put(e%2?M.r3:M.bud,a,FB-5,e%2?F(p.a,p.b,p.c):F(p.b,p.a,p.c,p.s))}
  if(v==0)for(let k=-j-1;k<=j;k++){const x=round((k+.5)*P);if(abs(x)>FA)continue;const s=x<0?-1:1,H=round(FB*.52),W=round(n*.3);box(x-6,x+6,FB-9,FB-1,p.s,p.k);box(x-2,x+2,FB-20,FB-9,p.d);R.put(cyp(W,H,1.9),x,FB-18-H,{k:p.k,a:p.a,b:p.t2,c:p.g});const y0=FB-18-2*H;R.line([[x,y0-14],[x,-FB*.6]],p.c,1);R.put(ol(x2(M.ess)),x,y0-5,{a:p.c},s,1);chain(x-s*0,-FB*.74,-FB*.66,M.lamp,F(p.a,p.s,p.a))}
  yield;
  if(v==0){R.scatter(2,{seed:8,gap:4,n:2500,l:[{s:M.r3,sym:1,P:[F(p.a,p.b,p.c),F(p.b,p.a,p.d)]},{s:M.dia,sym:1,P:[F(p.c,p.a,p.g)]},{s:M.bud,P:[F(p.b,p.a,p.a,p.s)]}]})}
  if(v==1)R.scatter(2,{seed:8,gap:5,n:900,l:[{s:M.bud,P:[F(p.b,p.a,p.c,p.s)]},{s:M.dot,sym:1,P:[F(p.s,p.c)]}]});
  if(v==3)R.scatter(2,{seed:8,gap:9,n:900,l:[{s:M.dot,sym:1,P:[F(p.u,p.t2)]},{s:M.r3,sym:1,P:[F(p.t2,p.u,p.d)]}]});
  // the cream label below the arch: signs nobody can read any more, and the year 1341
  if(v==0){const W=round(n*.66),H=max(6,round(W*.3)),y0=round(-FB*.35),d0=S('a..a.a.a..a..aa..a/a..a.a.a..a.a....a/a..aaaaa..a..a...a/a..a......a.a....a/a..a......aaaaa..a/a..a......a......a/a..a......a......a/a..a......a......a'),dt=H>10?x2(d0):d0,sg=S('......a......................../a....a.....a.aa.......a......../a...aa...aaa..a..a...aa..a...a/a....a..a..a..aaaa....a.aa...a/aa..aa..a.aa.....aa..aa..a..aa/.aaaaaaaa..aaaaaaaaaaa.aaaaaa./..............a..........a...../....a.a.......aa........a.a....');for(const x of bays){wipe(R,x-W-2,x+W+2,y0-H-2,y0+H+2,p.g);box(x-W,x+W,y0-H,y0+H,p.a,p.k);box(x-W+2,x+W-2,y0-H+2,y0-H+2,p.c);box(x-W+2,x+W-2,y0+H-2,y0+H-2,p.c);R.put(dt,x-W*.5,y0,{a:p.d});if(W>32)R.put(sg,x+W*.46,y0,{a:p.d});else R.put(S('....a......a../a..aa..a..a..a/aaaaaaaaaaaaaa/...a.....a.a..'),x+W*.48,y0,{a:p.d})}}
  yield;R.done(v==3?.035:.02);yield}};
/* ------------------------------------------------ 3 Borujerd */
Object.assign(M,{lotus:S('.....a/..a.aa/.aa.ab/aabaab/.abbac/..abcc/s.aacc/ss.aab/.ssssa/..sss./.....s','h'),
 eagle:S('b..........aa..../bb.....bb..aea.../.bbb.bbbb..aabb../..bbbbbb..aaa..../..abbbbb.aaaa..../a..abbbaaaaa...../aaaabbaaaaaa...../.aaaaaaacca....../..a.aaaaaa......./......c.c......../.....cc.cc.......'),
 bot:ol(S('.....aaa./...aaa.a./..aab...../..aabb..../.aabbbaa../.abbcbba../aabcdcbaa./abbbcbbba./abcbbbcba./aabbcbbaa./.aabbbaa../..aaaaa.../....a.....')),
 sprig:ol(S('......a/.....aa/....aab/...aabb/..aabbc/...abbc/....aab/.....aa/......s/..a...s/.aba..s/..a.s.s/.s...ss/..ss..s/...ssss/.....ss/......s','h')),
 apple:S('....a/...aa/.b.ab/bbbab/.b.aa/s..sa/ss.ss/.ssss/....s','h')});
designs['borujerd']={fa:'بروجرد',en:'Borujerd',from:'Borujerd',type:'borujerd',like:['https://abadis.ir/fatofa/چهاربره/','https://fa.wikipedia.org/wiki/قالی_بروجرد','https://ahmadcarpets.com/borujerd/','https://rugtherock.com/blogs/magazine/herati-pattern-persian-rugs','https://farshboom.ir/carpet/15060038/'],tone:['red','ivory','navy','blue','black'],
 dyes:[{k:'#1B1518',f:'#6A201B',g:'#98382E',t:'#A5463A',u:'#842E25',d:'#1F2A44',a:'#E6DAC0',b:'#C79A44',c:'#4A6C8C',s:'#56683F',t2:'#BC6A33',i:'#EFE5CE'},
  {k:'#1A1417',f:'#661F1A',g:'#8F2F27',t:'#9C3C32',u:'#7C271F',d:'#1F2A44',a:'#E6DAC0',b:'#4A6C8C',c:'#C79A44',s:'#56683F',t2:'#BC6A33',i:'#EFE5CE'},
  {k:'#0F1424',f:'#1F2A44',g:'#1F2A44',t:'#293757',u:'#182138',d:'#8F2F27',a:'#E6DAC0',b:'#4A6C8C',c:'#C79A44',s:'#56683F',t2:'#BC6A33',i:'#EFE5CE'},
  {k:'#0F1424',f:'#1A2540',g:'#1F2A44',t:'#2A3859',u:'#182138',d:'#8F2F27',a:'#E6DAC0',b:'#C79A44',c:'#4A6C8C',s:'#56683F',t2:'#BC6A33',i:'#EFE5CE'},
  {k:'#0C0E18',f:'#1A1F34',g:'#171C30',t:'#212840',u:'#111525',d:'#A8283A',a:'#E0B878',b:'#6E9A94',c:'#3C7C98',s:'#6E7C46',t2:'#DD6A28',i:'#EFE2C6'}],
 draw:function*(g,w,h,p,o){if(o.v==4){yield*bor4(g,w,h,p,o);return}const v=o.v,R=loom(g,w,h,p,o,1.3,v!=2);R.paint(()=>p.g);yield;
  const fit=(H,q,odd)=>{let n=max(1,round(2*H/q));if(odd&&!(n%2))n++;return 2*H/n};
  if(v==0){
   R.frame([ln(p.k),ln(p.b,2),ln(p.k),{w:21,g:p.d,p:21,f:vine(p.s,p.k,21,.45),sp:[[ol(M.apple),F(p.a,p.t2,p.g,p.s)],[ol(M.r6),F(p.b,p.a,p.g)],[ol(M.apple),F(p.g,p.b,p.a,p.s)],[ol(M.r6),F(p.a,p.c,p.g)]],co:[ol(M.r8),F(p.a,p.b,p.g)]},ln(p.k),ln(p.a,2),ln(p.k)]);yield;
   const{FA,FB}=R,PA=fit(FA,72,1),PB=fit(FB,60,1),nr=a=>round(a/PA),L=(a,b)=>{const x=abs(a/PA*2-2*round(a/PA)),y=abs(b/PB*2-2*round(b/PB));return[x+y,x,y]};
   // the net: straight bars that part at every joint
   R.paint((a,b,z)=>{if(z!=1)return 0;const m=abs(L(a,b)[0]-1)*(PA*PB/2/hypot(PA,PB));return m<1?p.a:m<2?p.k:m<3.2?p.t2:m<4.2?p.k:0});R.each((a,b,i)=>{if(R.Z[i]==1&&abs(L(a,b)[0]-1)*(PA*PB/2/hypot(PA,PB))<4.2)R.Z[i]=2});yield;
   const d=ol(loz(7,[[.2,'c'],[.36,'k'],[.62,'b'],[.76,'k'],[1,'a']])),lo=ol(M.lotus),A=ceil(FA/PA)*2+1,Bn=ceil(FB/PB)*2+1,bird=ol(M.bird),eg=ol(M.eagle);
   const clip=(f)=>f;for(let j=-Bn;j<=Bn;j++)for(let i=-A;i<=A;i++){const x=i*PA/2,y=j*PB/2;if(abs(x)>FA+1||abs(y)>FB+1)continue;const e=abs(x)>FA-9||abs(y)>FB-9;
    if(mod(i+j,2)){if(!e)mod(j,2)?R.put(d,x,y,F(p.b,p.d,p.a)):R.put(lo,x,y,F(p.a,p.c,p.b,p.s),1,1)}
    else if(!e){const q=mod(abs(i)*2+abs(j)*3,5),C=[{a:p.a,b:p.c,c:p.b,e:p.k},{a:p.d,b:p.b,c:p.a,e:p.a},{a:p.b,b:p.a,c:p.d,e:p.k},{a:p.a,b:p.s,c:p.t2,e:p.k},{a:p.c,b:p.a,c:p.b,e:p.k}][q],s=x<0||(x==0&&mod(j,4)<2)?1:-1;q==1||q==4?R.put(eg,x,y,C,s,1):R.put(bird,x,y,C,s,1);for(const X of[-1,1])R.put(M.bud,x+X*PA*.19,y-PB*.1,F(p.b,p.a,p.k,p.s));for(const Y of[-1,1])R.put(M.r3,x,y+Y*PB*.3,F(p.b,p.a,p.d))}}
   yield;R.m2=1;R.scatter(1,{seed:3,gap:3,n:3000,l:[{s:M.dot,sym:1,P:[F(p.b,p.a),F(p.d,p.a)]}]})}
  if(v==1){
   R.frame([ln(p.k),dots(p.d,[p.a,p.c,p.g],7,8),ln(p.k),{w:19,g:p.a,p:19,f:vine(p.s,p.a,19,.55),sp:[[ol(M.r6),F(p.g,p.b,p.a)],[ol(M.bud),F(p.d,p.c,p.g,p.s)],[ol(M.r6),F(p.b,p.g,p.a)],[ol(M.bud),F(p.g,p.c,p.d,p.s)]],co:[ol(M.r7),F(p.g,p.c,p.d)]},ln(p.k),dots(p.g,[p.a,p.c,p.d],7,8),ln(p.k)]);yield;
   const{FA,FB}=R,PA=fit(FA,17,1),PB=fit(FB,19,1),m=round(FB/PB-.5),n=round(FA/PA-.5);
   const C=[{a:p.a,b:p.d,c:p.c,d:p.g},{a:p.a,b:p.b,c:p.a,d:p.g},{a:p.a,b:p.g,c:p.d,d:p.a},{a:p.a,b:p.d,c:p.a,d:p.t2},{a:p.a,b:p.s,c:p.a,d:p.g}];
   for(let j=-m;j<=m;j++){const h=mod(j,2);for(let i=-n;i<=n+(h?0:0);i++){const x=(i+(h?.5:0))*PA;if(abs(x)>FA-6)continue;R.put(M.bot,x,j*PB,C[mod([0,1,0,2,3,0,4][mod(i+3*j,7)],5)],mod(j,2)?-1:1,1);if((i+(h?1.5:1))*PA<FA-2)R.put(M.dot,x+PA/2,j*PB-PB*.5+1,F(p.c,p.a))}if(j%4==0)yield}}
  if(v==2){
   R.frame([ln(p.k),bars([p.d,p.c,p.d,p.a],3,3),ln(p.k),{w:21,g:p.g,p:23,f:vine(p.s,p.k,21,.5),sp:[[ol(M.r7),F(p.d,p.a,p.c)],[ol(M.apple),F(p.a,p.d,p.c,p.s)]],co:[ol(M.r8),F(p.a,p.d,p.c)]},ln(p.k),dots(p.a,[p.d,p.b,p.s,p.k],7,8),ln(p.k)]);yield;
   const{FA,FB,E}=R,A=E*(R.HB>140?.6:.74),H=FB*.68,ins=k=>(a,b)=>{const x=st(a,6),y=st(b,5);return x/A+y/H*.92<=k&&y<=H*.86*k&&x<=A*.94*k};
   const rim=[[1,p.k],[2,p.a],[1,p.k],[2,p.c],[1,p.k]];
   R.shape(ins(1),{o:[[1,p.k]],i:rim,fill:p.d,z:2});R.shape((a,b)=>{const e=min(FA,E+20)-abs(a);return st(e,6)/A+st(FB-abs(b),5)/H*.92<.62||e<0},{only:[1],i:rim,fill:p.d,z:3});yield;
   // pendant
   const c0=A+max(15,A*.13),r=max(13,FB*.17);R.line4([[A-4,0],[c0,0]],p.a,3,p.k);R.shape((a,b)=>st(abs(a)-c0,3)*.8+st(b,3)<=r*.8&&abs(b)<r*.72,{o:[[1,p.k]],i:[[1,p.k],[1,p.a],[1,p.k]],fill:p.d,z:4});R.put4(M.r6,c0,0,F(p.a,p.c,p.d));
   R.shape(ins(.36),{o:[[1,p.k]],i:[[1,p.k],[2,p.c],[1,p.k]],fill:p.g,z:5});R.put(ol(ros(max(8,round(H*.16)),12)),0,0,F(p.a,p.d,p.c));yield;
   // great straight-stemmed flowers in the field, the same smaller in the red
   R.scatter(1,{seed:31,gap:3,n:2600,l:[{s:M.sprig,P:[F(p.a,p.d,p.c,p.s),F(p.c,p.d,p.a,p.s),F(p.b,p.a,p.d,p.s)]},{s:ol(star8(8,[[.2,'c'],[.34,'k'],[.6,'b'],[.7,'k'],[1,'a']])),sym:1,P:[F(p.a,p.b,p.d),F(p.s,p.a,p.c)]}]});R.strew(1,[p.a,p.b,p.c,p.d],{seed:7,s:p.s,big:0,gap:3});
   R.scatter(2,{seed:12,gap:3,n:2500,l:[{s:M.sprig,P:[F(p.a,p.b,p.c,p.s),F(p.g,p.c,p.a,p.k)]},{s:ol(M.r7),sym:1,P:[F(p.a,p.b,p.c),F(p.c,p.g,p.a)]}]});for(const z of[2,3,5])R.strew(z,z==5?[p.a,p.c,p.b,p.d]:[p.a,p.g,p.c,p.b],{seed:z,s:p.s,gap:3,t:z==3?5:1,big:z==3?1:0})}
  if(v==3){
   R.frame([ln(p.k),ln(p.b,2),ln(p.k),{w:17,g:p.d,p:18,sp:[[ol(M.star6),F(p.a,p.g,p.b)],[ol(M.four),F(p.b,p.g,p.a)]],co:[ol(M.star6),F(p.b,p.g,p.a)]},ln(p.k),ln(p.a,2),ln(p.k)]);yield;
   const{FA,FB}=R,PA=fit(FA,82,1),PB=fit(FB,96,1),ry=PB/2-1,rx=PA/2-1,C=[[p.d,p.t2],[p.s,p.c],[p.d,p.b],[p.c,p.a]];
   const units=C.map(([c1,c2],n)=>{const X=ceil(rx),Y=ceil(ry),fx=X*.47,fy=Y*.52,hex=(x,y)=>max(abs(x)/fx,abs(y)/fy*.62+abs(x)/fx*.4);
    // the long toothed leaves that bend round the frame
    const s=shp(X,Y,(x,y)=>{const e=hypot(x/rx,y/ry),t=mod(abs(y)+(abs(x)>rx*.6?0:abs(x)*.6),7)/7;return hex(x,y)>1.13&&e<.985-.09*t&&e>.6+.3*(abs(y)/ry)**3&&abs(x)>2.5+max(0,abs(y)-ry*.7)*.1},[[1,'k'],[1,'e'],[1,'k']],(x,y)=>{const e=hypot(x/rx,y/ry);return abs(e-.78)<.022?'e':mod(abs(y)+round(abs(x)*.7),6)<1?'k':'d'});
    const f=shp(ceil(fx)+1,ceil(fy*1.62)+1,(x,y)=>hex(x,y)<=1,[[1,'k'],[1,'a'],[1,'k'],[1,'b']],'f'),crown=ol(S('..........a/.....a...aa/a....a...aa/aa..aaa.aaa/aa..aba.aba/aba.aba.aba/abaaabaabba/abbaabbabbb/.abbabbabbc/.aabbbbbbcc/..abbccbbcc/..aabcccbcd/...abbccccd/...aabbcccc/....aabbbbc/.....aabbbb/......aaabb/.s......aaa/.ss...s...s/..sss.sss.s/...ssssssss/.....ss..ss/..........s/......s...s/.......ss.s/........sss/..........s','h'));
    return{s:over(s,[f,0,0],[crown,0,0]),P:{d:c1,e:c2,a:p.a,b:n%2?p.t2:p.b,c:p.d,f:p.u,k:p.k,s:p.s}}});yield;
   const m=round(FB/PB-.5),n=round(FA/PA-.5);for(let i=-n;i<=n;i++)for(let j=-m;j<=m;j++){const U=units[mod(abs(i)+2*abs(j),4)];R.put(U.s,i*PA,j*PB,U.P)}
   for(let i=-n-1;i<=n;i++)for(let j=-m-1;j<=m;j++){const x=(i+.5)*PA,y=(j+.5)*PB,e=abs(x)>FA-9||abs(y)>FB-9;if(!e)R.put(ol(M.star6),x,y,F(p.a,p.d,p.b))}yield;R.m2=1;R.strew(1,[p.a,p.b,p.c,p.d],{seed:5,big:0,gap:2,s:p.s})}
  yield;R.done();yield}};
/* ------------------------------------------------ 4 Qazvin: two city carpets with the fine pen, the colour card and a village rug */
/* a full frame set out from the four corners */
function*r2frame(g,w,h,cx,cy,B,fn){const X=max(cx,w-cx),Y=max(cy,h-cy);for(const sx of[1,-1])for(const sy of[1,-1]){if((sx>0?w-cx:cx)<X-B-2&&(sy>0?h-cy:cy)<Y-B-2)continue;g.save();g.translate(cx+sx*X,cy+sy*Y);g.scale(-sx,-sy);g.beginPath();g.rect(0,0,X+.2,Y+.2);g.clip();yield*frame(g,X,Y,fn,B);g.restore();yield}}
designs['qazvin']={fa:'قزوین',en:'Qazvin',from:'Qazvin',type:'qazvin',like:['https://fa.wikipedia.org/wiki/%D9%82%D8%A7%D9%84%DB%8C_%D9%82%D8%B2%D9%88%DB%8C%D9%86','https://socialhistory.ihcs.ac.ir/article_8919_9fd7c9fc436c0b439e0b56159eafacc8.pdf','https://losangeleshomeofrugs.com/9-2-x-4-9-kazvin-authentic-persian-hand-knotted-area-rug-110235/','https://thepersianknot.com/qazvin-1278/','https://socialhistory.ihcs.ac.ir/article_8919_9fd7c9fc436c0b439e0b56159eafacc8.pdf'],tone:['ivory','blue','red','rose','red'],
 dyes:[{k:'#2A1C1C',f:'#7A2419',g:'#ECE8E4',t:'#F7F4EE',u:'#DCD4CA',d:'#1C2036',a:'#A33324',b:'#3D5C96',c:'#D8707A',s:'#7C6A55',t2:'#4E6B4A',i:'#F7F0E2'},
  {k:'#171A2E',f:'#223A78',g:'#E8DDC4',t:'#F0E7D2',u:'#D8CBAE',d:'#1B1E30',a:'#A3231F',b:'#2F4F9A',c:'#D9B98A',s:'#5C7A5A',t2:'#9A6E2E',i:'#EDE8DE'},
  {k:'#15151A',f:'#6E151B',g:'#8E1C22',t:'#9C2A2F',u:'#7A161C',d:'#1B2424',a:'#E9DEC8',b:'#D88A86',c:'#C8682E',s:'#3E7A78',t2:'#8A5E3C',i:'#EFE6D4'},
  {k:'#4A3230',f:'#74403C',g:'#E8DCC2',t:'#F2E8D2',u:'#DACBAC',d:'#E3B9B0',a:'#C97F7C',b:'#7F9FB6',c:'#A8483E',s:'#8E8A62',t2:'#6F8A6E',i:'#F6EFDF'},
  {k:'#1D1420',f:'#6A1620',g:'#861E2B',t:'#962B37',u:'#701621',d:'#1C2548',a:'#EBDFC8',b:'#4F6C9C',c:'#D59C8C',s:'#A79A78',t2:'#7F9AA0',i:'#F4EBD9'}],
 draw:function*(g,w,h,p,o){if(o.v==4){yield*qaz4(g,w,h,p,o);return}const v=o.v,{cx,cy}=o;
  if(v==0||v==3){const m=h>w*1.1?22:v?40:42,B=13+m+11+5,X=max(cx,w-cx),Y=max(cy,h-cy),FX=X-B,FY=Y-B,vert=h>w*1.1,pale=v==3,LX=vert?FY:FX,LY=vert?FX:FY,A=min((o.W||350)*.78,LX*(h>400&&!vert?.6:.8)),H=min(LY*.76,A*.66),tp=O=>vert?O.map(([x,y])=>[y,x]):O;
   const O=tp(contour(A,H,5,.3,1.28)),W2=tp(contour(A+25,H+25,5,.3,1.28)),big=q=>q.map(([x,y])=>[x,y]);
   g.fillStyle=p.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,p,3,1);yield;
   // the white ground: branches that curl like tendrils, dark bunches like grapes
   const G=[[.42,.86],[.7,.56],[.93,.83],[.97,.3],[.62,.93]].map(([x,y])=>[x*LX*.94,y*LY*.92]).filter(([x,y])=>(x/(A+60))**1.6+(y/(H+44))**1.6>1).map(q=>vert?q.reverse():q),c1=A+44,pend=vert?[0,c1]:[c1,0];
   const f=field(FX,FY,k=>{k.fillStyle='#000';k.fillRect(0,0,FX+1,FY+1);k.globalCompositeOperation='destination-out';trace(k,O);k.fill();bands(k,O,[[62,'#000']]);for(const[x,y]of G){k.beginPath();k.arc(x,y,15,0,TAU);k.fill()}k.beginPath();k.arc(...pend,28,0,TAU);k.fill()},p,{seed:pale?12:8,scale:pale?1.12:1,big:1.5,fill:.8});yield;yield*four(g,cx,cy,w,h,f);
   const grape=(x,y,r)=>{leaf(g,x,y-r*.7,r*.9,-.5,.8,p,p.t2);leaf(g,x,y-r*.7,r*.9,PI+.5,-.8,p,p.t2);for(let j=0;j<5;j++)for(let i=0;i<=4-j;i++){const X=x+(i-(4-j)/2)*r*.36,Y=y+(j-1.6)*r*.33;dot(g,X,Y,r*.21,p.k);dot(g,X,Y,r*.16,pale?p.b:'#4A3558');dot(g,X-.5,Y-.5,r*.05,p.i)}};
   for(const sx of[1,-1])for(const sy of[1,-1])for(const[x,y]of G)grape(cx+sx*x,cy+sy*y,13);yield;
   // the medallion
   const q=pale?{...p,g:'#DDA9A0',t:'#E6B8AF',u:'#D29A92',a:'#F6EDDA',b:'#6E8FA8',c:'#A8483E',s:'#7E7A50',d:'#F2E8D2'}:{...p,g:'#A33324',t:'#B2442F',u:'#8E2A1D',a:'#F0E6D6',b:'#33508C',c:'#E39A98',s:'#DD9A92',t2:'#6A5636',d:'#1C2036'},I=pale?polar(H*.42,t=>.86+.14*abs(cos(t*6))**.6):polar(H*.36,t=>.84+.16*abs(cos(t*4))**.6);
   g.save();g.translate(cx,cy);trace(g,O);g.fillStyle=q.g;g.fill();g.save();g.clip();under(g,-cx,-cy,w,h,q,5,1);g.restore();g.restore();
   const mx=ceil(min(X,vert?H:A)),my=ceil(min(Y,vert?A:H)),f2=field(mx,my,k=>{trace(k,O);k.fill();k.globalCompositeOperation='destination-out';bands(k,O,[[22,'#000']]);trace(k,I);k.fill();bands(k,I,[[14,'#000']])},q,{seed:pale?6:4,scale:.9,big:1.4});yield;yield*four(g,cx,cy,w,h,f2);
   g.save();g.translate(cx,cy);
   if(!pale){bands(g,O,[[11,p.k],[9.6,'#6A5636'],[8,'#8D7240'],[6,'#6A5636'],[3.6,p.k],[2.2,'#C9A45E']]);along(O,13,(x,y,a,i)=>{leaf(g,x,y,8,a+.5,.8,p,'#B08D4E');leaf(g,x,y,8,a+PI-.5,-.8,p,'#8D7240')})}
   else{bands(g,O,[[6,p.k],[4.8,p.i],[2,p.c]]);along(O,15,(x,y,a,i)=>{leaf(g,x,y,8,a+.7,.8,p,p.t2);leaf(g,x,y,8,a+PI-.7,-.8,p,p.s);rosette(g,x,y,i%2?6.4:4.6,8,p,a,i%4==1?0:i%2?2:1)})}yield;
   trace(g,I);g.fillStyle=pale?p.d:'#1C2036';g.fill();bands(g,I,[[8,p.k],[6.8,p.i],[4,p.k],[2.8,p.c]]);const r=H*(pale?.42:.36);for(let i=0;i<8;i++){const t=i*TAU/8;leaf(g,cos(t)*r*.3,sin(t)*r*.3,r*.42,t+.5,.7,q,p.t2);leaf(g,cos(t)*r*.3,sin(t)*r*.3,r*.42,t-.5,-.7,q,p.t2);rosette(g,cos(t)*r*.62,sin(t)*r*.62,r*.15,8,pale?p:q,t,i%2?1:0)}rosette(g,0,0,r*.36,12,{...p,a:pale?p.i:'#D9A84A',b:p.a},0,0);
   // a separate drop above and below, wrapped by curled leaves
   for(const s of[1,-1]){g.save();vert?g.rotate(s*PI/2):g.rotate(s>0?0:PI);g.translate(c1,0);for(const e of[1,-1]){leaf(g,-20,e*3,26,e*.75,-e*1.5,p,pale?p.s:'#7B6242');leaf(g,-18,e*2,17,e*1.6,-e*1.4,p,p.t2);leaf(g,20,e*2,15,PI-e*.9,e*1.2,p,pale?p.s:'#7B6242')}ogee(g,24,11,-19);ink(g,pale?p.b:'#A33324',p.k,3);g.strokeStyle=pale?p.i:'#C9A45E';g.lineWidth=1.2;g.stroke();for(const e of[1,-1]){leaf(g,-4,0,11,e*.8,-e*.6,q,q.t2);leaf(g,2,0,11,PI+e*.8,e*.6,q,q.c)}rosette(g,-10,0,3.6,6,q,0,1);rosette(g,11,0,3.6,6,q,0,1);rosette(g,0,0,5,8,q,0,0);g.restore()}
   // the wreath: pink roses and blue berries among feathery leaves
   along(W2,33,(x,y,a,i)=>{if(abs(vert?y:x)>A+4)return;const n=a-PI/2;for(const e of[-1,1]){leaf(g,x,y,17,a+(e>0?0:PI)+e*.25,e*.7,p,p.t2);leaf(g,x,y,14,n+e*.9,e*.7,p,p.t2);leaf(g,x,y,12,n+PI+e*1,e*.7,p,p.s);for(let k=0;k<4;k++){const t=k*1.6,X=x+cos(a)*e*11+cos(t)*2.2,Y=y+sin(a)*e*11+sin(t)*2.2;dot(g,X,Y,1.9,p.k);dot(g,X,Y,1.4,p.b)}}rosette(g,x,y,8.6,8,{...p,a:i%2?p.c:T(p.c,.07),b:p.a,c:T(p.c,-.08)},a,i%2?0:4);rosette(g,x+cos(n)*9,y+sin(n)*9,4,6,p,a,1)});g.restore();yield;
   const bp=pale?{...p,g:'#DDA9A0',t:'#E6B8AF',u:'#D29A92',d:'#E8DCC2',a:'#F4EAD6',c:'#A8483E'}:{...p,g:'#1F2F63',t:'#2C4080',u:'#17234C',a:'#EDE3D2',b:'#B23A32',c:'#7FA0CC',s:'#A98F5C',t2:'#5E8270'},gp=pale?{...p,b:'#C98F88',d:p.g}:{...p,b:'#A33324',a:'#D9C08E',c:'#7FA0CC',d:'#2450A0'};
   yield*r2frame(g,w,h,cx,cy,B,function*(g,L){g.fillStyle=p.k;g.fillRect(0,0,L+9,B);guard(g,L,0,13,gp,3,gp.b);yield;const e=L-13-m/2,s=e/max(1,round(e/m/1.2))/m;yield*main(g,L,13,m,bp,bp.g,{off:13+m/2,v:0,step:s});yield;guard(g,L,13+m,11,gp,0,gp.d);guard(g,L,24+m,5,gp,2)});return}
  if(v==1){const R=loom(g,w,h,p,o,1,1);R.paint(()=>p.g);
   R.frame([ln(p.k),ln(p.a,3),ln(p.k),{w:17,g:p.b,p:19,sp:[[M.star6,F(p.i,p.a,p.i)],[ol(M.four),F(p.a,p.i,p.c)]],co:[M.star6,F(p.a,p.i,p.b)]},ln(p.k),ln(p.a,2),ln(p.i,2),ln(p.k)]);yield;
   const{FA,FB}=R,odd=(H,q)=>{let n=max(1,round(2*H/q));return n%2?n:2*H/q>n?n+1:n-1},na=odd(FA,FA<120?50:82),nb=odd(FB,FA<120?50:82),PA=2*FA/na,PB=2*FB/nb,r=min(PA,PB)/2,W=['#D8707E','#A3231F','#2450A0','#EDE8DE','#C8922E','#7A6A58','#5E9A8E','#8E1838','#D3682E','#8FB2D0','#1F2A54','#3F6F4C','#B98A5A','#6C4A72'];
   const col=(a,b)=>{const i=round(a/PA),j=round(b/PB);return j==-(nb-1)/2&&!i?'#10121E':W[mod(i*5+j*3+(i*j%3)*2+7,14)]},loc=(a,b)=>[abs(a-round(a/PA)*PA)/(PA/2),abs(b-round(b/PB)*PB)/(PB/2)];
   R.shape((a,b)=>{if(abs(a)>FA||abs(b)>FB)return 0;const[x,y]=loc(a,b);return max(x,y)<=.6||hypot(x-.56,y)<.41||hypot(x,y-.56)<.41||abs(x-.64)+abs(y-.64)<.16},{i:[[1,p.k],[2,(a,b)=>{const c=col(a,b);return okl(c)[0]>.72?p.a:p.i}],[1,p.k]],fill:col,z:2});yield;
   for(let i=-(na-1)/2;i<=(na-1)/2;i++)for(let j=-(nb-1)/2;j<=(nb-1)/2;j++){const x=i*PA,y=j*PB,c=col(x,y),l=okl(c)[0]>.6,no=(j+(nb-1)/2)*na+i+(na-1)/2+1;

    if(c=='#10121E'){[['qazvin-1',-.47],['qazvin-2',-.03],['qazvin-3',.5]].forEach(([n,Y])=>R.put(wsp(n,WOVEN[n].h*r/560,'a',.05),x,y+Y*r,{a:p.c}))}
    else R.put(num(no,round(r*.72)),x,y,{a:l?['#17214A','#8E1838','#2450A0'][no%3]:c=='#A3231F'||c=='#8E1838'?['#17214A','#D9B98A'][no%2]:['#EDE8DE','#D9B98A','#E07A6A'][no%3]})}yield;
   // strings of small flowers in the light bands between the panels
   for(let i=-(na+1)/2;i<(na+1)/2;i++)for(let j=-(nb+1)/2;j<(nb+1)/2;j++){const x=(i+.5)*PA,y=(j+.5)*PB,ea=abs(x)>FA-2,eb=abs(y)>FB-2;if(!ea&&!eb){R.put(ol(M.r6),x,y,mod(i+j,2)?F(p.a,p.c,p.i):F(p.b,p.c,p.i));for(const[X,Y]of[[1,0],[-1,0]])R.put(M.leaf,x+X*13,y,F(p.s,p.t2),X)}}
   R.m2=0;R.scatter(1,{seed:3,gap:1,n:9000,l:[{s:M.r4,sym:1,P:[F(p.a,p.c,p.i),F(p.b,p.i,p.a)]},{s:M.r3,sym:1,P:[F(p.a,p.i,p.c),F(p.b,p.i,p.c)]}]});R.scatter(1,{seed:4,gap:1,n:9000,l:[{s:M.dot,sym:1,P:[F(p.s,p.t2),F(p.t2,p.a)]}]});yield;R.done();yield;return}
  const R=loom(g,w,h,p,o,1.35);R.paint(()=>p.g);R.frame([ln(p.k),{...dots(p.k,[p.c,p.b,p.s],7,8)},ln(p.b),ln(p.k),{w:19,g:'#2E2A48',p:19,sp:[[ol(okt(7,[[.2,'c'],[.34,'k'],[.62,'b'],[.76,'k'],[1,'a']])),F(p.a,p.g,p.b)],[ol(M.lotus),F(p.b,p.g,p.a,p.s)],[ol(x2(S('...a.../..aba../.ab.ba./ab...ba'))),F(p.a,p.c)],[ol(M.lotus),F(p.a,p.g,p.c,p.s)]],co:[ol(M.star6),F(p.a,p.g,p.c)]},ln(p.k),ln(p.b),{...dots(p.k,[p.b,p.c,p.s],7,8)},ln(p.k)]);yield;
  const{FA,FB,E}=R,A=min(FA-3,E),H=FB*.93,big=R.HB>140;
  R.shape((a,b)=>{const x=st(a,5),n=abs(abs(a)-A*.2)<7?12:abs(abs(a)-A*.2)<13?6:0;return abs(b)<=H-n&&x*.62+st(b,4)*A/H*.5<=A*.8&&abs(a)<=A},{i:[[1,p.k],[2,p.a],[1,p.k],[2,p.b],[1,p.k]],fill:p.d,z:2});yield;
  const A2=A*(big?.4:.47),H2=FB*.56,hx=k=>(a,b)=>max(st(b,2)/H2,st(a,4)/A2*.62+st(b,4)/H2*.44)<=k&&abs(a)<=A2*1.5*k,Ax=A2/.62;
  R.shape(hx(1),{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[5,(a,b)=>mod(abs(a)+abs(b),8)<4?p.b:p.g],[1,p.k]],fill:p.g,z:3});
  // the neck and its lantern
  const a0=Ax,a1=a0+(A-a0)*.4,r=max(12,min(FB*.15,(A-a0)*.28));R.strew(5,[p.a,p.g,p.c,p.b],{big:0,gap:2});R.line4([[a0-3,0],[a1,0]],p.g,3,p.a);R.shape((a,b)=>{const x=abs(a)-a1,y=st(b,4);return y<=r&&abs(x)<=r&&st(x,4)+y<=r*1.25||(y<=r*.45&&abs(x)<=r*1.35)},{o:[[1,p.k]],i:[[1,p.k],[1,p.a],[1,p.k]],fill:p.g,z:4});R.put4(M.star6,a1,0,F(p.a,p.d,p.c));
  R.shape(hx(.34),{o:[[1,p.k]],i:[[1,p.k],[4,(a,b)=>mod(abs(a)+abs(b),6)<3?p.a:p.t2],[1,p.k]],fill:p.t2,z:5});R.put(M.star6,0,0,F(p.a,p.g,p.b));R.strew(5,[p.a,p.g,p.c,p.d],{t:3,gap:3,big:0});yield;
  const car=ol(S('a.......a/.a..a..a./..a.a.a../...aaa.../aaaacaaaa/...aaa.../..a.a.a../.a..a..a./a.......a')),bl=[...BIG.slice(0,2),BIG[3],ol(M.tulip),car];
  R.strew(2,[p.a,p.b,p.c,p.s,p.t2],{seed:5,t:1.5,B:bl});R.strew(3,[p.a,p.d,p.b,p.s,p.c],{seed:9,t:1.5,B:bl});R.strew(1,[p.a,p.b,p.d,p.c],{seed:4,t:2,B:bl});yield;R.done();yield}};
/* ------------------------------------------------ 5 Ilam: the pool and the jamak */
designs['ilam']={fa:'ایلام',en:'Ilam',from:'Ilam',type:'ilam',like:[...Array(4).fill('https://hsi.kashanu.ac.ir/article_112038_7a72a98051fff0f8a81c2ac32423ba2c.pdf'),'https://www.cpersia.com/fa/handmade-carpet/فرش-دستباف-دو-متری-ایلام-کد-174093.html'],tone:['red','red','rose','brown','ivory'],
 dyes:[{k:'#160F14',f:'#6E1A20',g:'#A02A30',t:'#AE383C',u:'#8A2228',d:'#221F24',a:'#E5D8BF',b:'#CC6B34',c:'#D06A80',s:'#4F6A4A',t2:'#26294A',i:'#EFE5D0'},
  {k:'#160F14',f:'#74181F',g:'#B52B33',t:'#C2393F',u:'#9C232B',d:'#221F24',a:'#E5D8BF',b:'#C99A3C',c:'#D06A80',s:'#4A7350',t2:'#23264A',i:'#F0E7D4'},
  {k:'#161428',f:'#6A1A26',g:'#A02A30',t:'#AE383C',u:'#8A2228',d:'#26294A',a:'#EFE5D0',b:'#4C6FA0',c:'#D98498',s:'#5E8258',t2:'#C99A3C',i:'#F3EAD8'},
  {k:'#17162A',f:'#4E3B28',g:'#A98A63',t:'#B59872',u:'#987A55',d:'#26294A',a:'#E5D8BF',b:'#8E2F2C',c:'#7E9CB4',s:'#5C4630',t2:'#A02A30',i:'#EFE5D0'},
  {k:'#241720',f:'#6E1620',g:'#F1E8D2',t:'#F7F0DF',u:'#E5DABF',d:'#20264A',a:'#8C1C26',b:'#4C5F9A',c:'#D6938E',s:'#4C7068',t2:'#BE8638',i:'#F8F1E2'}],
 draw:function*(g,w,h,p,o){if(o.v==4){yield*ila4(g,w,h,p,o);return}const v=o.v,R=loom(g,w,h,p,o,1.35),big=R.HB>140;R.paint(()=>p.g);const hk=ol(S('.aaaaaa/aaaaaaa/aa...aa/aa...aa/aa.aaaa/aa.aaa./aa...../aa.....')),hk2=ol(S('.aaaa/.a..a/.a.../aa.../a....'));
  const bf=ol(M.bfly),lf=ol(M.leaf);
  R.frame(v==0?[ln(p.k),zig(p.d,p.a,p.k,8,12,p.b),ln(p.k),{w:19,g:p.d,p:20,sp:[[ol(M.r7),F(p.b,p.c,p.a)],[lf,F(p.s,p.a)],[bf,F(p.c,p.a,p.b)],[lf,F(p.b,p.a)]],co:[ol(M.r7),F(p.c,p.a,p.b)]},ln(p.k),zig(p.a,p.g,p.k,8,12,p.d),ln(p.k)]:
   v==1?[ln(p.k),teeth(p.g,p.a,5,8),ln(p.k),{w:19,g:p.t2,p:20,f:(s,t,P)=>abs(mod(s+(t-9)*(s<0?-1:1)*.9,P)-P/2)<1.1?p.s:0,sp:[[ol(M.r6),F(p.a,p.g,p.b)],[ol(M.r6),F(p.g,p.a,p.b)]],co:[ol(M.r7),F(p.a,p.g,p.s)]},ln(p.k),teeth(p.a,p.g,5,8),ln(p.k)]:
   v==2?[ln(p.k),dots(p.g,[p.a,p.t2,p.d],7,8),ln(p.a),ln(p.k),{w:19,g:p.d,p:20,sp:[[ol(M.r7),F(p.a,p.g,p.g)],[lf,F(p.g,p.a)],[ol(M.r7),F(p.g,p.a,p.a)],[lf,F(p.a,p.g)]],co:[ol(M.r7),F(p.a,p.b,p.g)]},ln(p.k),ln(p.a),dots(p.g,[p.a,p.s,p.d],7,8),ln(p.k)]:
   [ln(p.k),ln(p.d,3),ln(p.k),{w:19,g:p.g,p:20,sp:[[ol(M.r7),F(p.d,p.c,p.a)],[lf,F(p.s,p.a)],[ol(M.star6),F(p.b,p.a,p.d)],[lf,F(p.d,p.c)]],co:[ol(M.r7),F(p.d,p.b,p.a)]},ln(p.k),zig(p.d,p.c,p.k,7,12),ln(p.k)]);yield;
  const{FA,FB,E}=R;
  // the stepped wave along both long sides
  if(v<2){const wv=a=>st(tri(a,48)*13,3)+(v?5:4);R.shape((a,b)=>FB-abs(b)<=wv(a)&&FB-abs(b)>(v?wv(a)-3:-1),{only:[1],o:v?0:[[1,p.k],[1,p.b]],fill:p.d,z:7});if(v)R.paint((a,b,z)=>0)}
  const jam=(a0,S,n=.3,q=.3)=>(a,b)=>{const x=abs(a-a0),y=abs(b);return x<=S&&y<=S&&!(x<S*n&&y>S*(1-q))&&!(y<S*n&&x>S*(1-q))};
  const four=(a,b)=>{const q=14,U=(a+b+400*q)/q,V=(a-b+400*q)/q,i=floor(U),j=floor(V),x=U-i,y=V-j;if(x<.12||y<.12)return p.k;if(abs(x-.56)<.06||abs(y-.56)<.06)return p.d;return[p.b,p.c,p.g,p.a][mod(i-j,2)*2+mod(i,2)]};
  if(v==0||v==3){const S0=min(E*(v?.27:.22),FB*(v?.56:.5)),a0=E*(v?.62:.585),A=E*(v?.17:.27),H=FB*(v?.34:.52);
   R.line([[-a0,0],[a0,0]],p.k,7);R.line([[-a0,0],[a0,0]],v?p.d:p.b,3);
   R.shape(jam(0,S0),{o:[[1,p.k],[1,v?p.c:p.b]],i:[[1,p.d],[1,v?p.b:p.c]],fill:p.d,z:2});for(const x of[1,-1])for(const y of[1,-1]){R.put(hk,x*(S0+5),y*(S0-3),F(p.d),x,y);R.put(hk,x*(S0-3),y*(S0+5),F(p.d),x,y,1)}
   // the upright panel in its heart
   const pa=S0*.42,pb=S0*.3;R.shape((a,b)=>abs(a)<=pa&&abs(b)<=pb,{i:[[1,p.k],[3,(a,b)=>mod(abs(a)+abs(b),6)<3?p.a:(v?p.b:p.c)],[1,p.k]],fill:v?p.c:p.a,z:3});R.put(loz(max(5,round(pb*.72)),[[.25,'c'],[.4,'k'],[.7,'b'],[.82,'k'],[1,'a']],1.5),0,0,F(v?p.b:p.c,p.a,p.d));R.scatter(3,{gap:1,n:900,l:[{s:M.dot,sym:1,P:[F(v?p.b:p.c,v?p.a:p.b)]}]});
   R.strew(2,v?[p.c,p.a,p.b]:[p.b,p.c,p.a,p.g],{seed:6,B:[ol(M.r7)],gap:3});yield;
   if(!v){R.shape((a,b)=>st(abs(a)-a0,5)/A+st(b,5)/H<=1,{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[4,p.d],[1,p.b]],fill:four,z:4});const r=min(A,H)*.3;R.shape((a,b)=>st(abs(a)-a0,3)+st(b,3)<=r,{o:[[1,p.k]],i:[[1,p.a],[1,p.k]],fill:p.d,z:5});R.put4(ol(M.r6),a0,0,F(p.b,p.a,p.c));
    for(let i=1;i<4;i++)R.put4(hk2,a0+A*(1-i/4)+4,H*i/4+4,F(p.d))}
   else{for(const s of[1,-1]){const Q=s>0?[A,H*1.25]:[A*1.15,H*.85];R.shape((a,b)=>st(a-s*a0,4)/Q[0]+st(b,4)/Q[1]<=1&&(s>0||1),{o:[[1,p.k]],i:[[1,p.k],[1,p.c],[1,p.k]],fill:p.d,z:4});const r=min(...Q)*.42;R.shape((a,b)=>st(a-s*a0,3)+st(b,3)<=r,{i:[[1,p.k],[1,p.a],[1,p.k]],fill:p.b,z:5});R.put(M.star,s*a0,0,F(p.a,p.d,p.c));for(let i=1;i<3;i++)for(const x of[1,-1])for(const y of[1,-1])R.put(hk2,s*a0+x*(Q[0]*(1-i/3)+4),y*(Q[1]*i/3+4),F(p.d),x,y);if(s<0)R.line([[-a0-Q[0],0],[-a0-Q[0]-14,0]],p.d,3);else for(const y of[1,-1])R.put(hk,a0+Q[0]+6,y*6,F(p.d),1,y)}}yield;
   // hooked corner pieces, brackets that open to the field
   const C=FB*.42,X=min(FA,E+14);R.shape((a,b)=>{const x=X-abs(a),y=FB-abs(b),s=st(x,6)+st(y,6);return(s<=C&&(!v||s>C*.62||x<4||y<4))||(!v&&x<0)},{only:v?[1]:[1,7],i:v?[[1,p.k]]:[[1,p.k],[1,p.b],[1,p.k]],fill:p.d,z:6});for(let i=1;i<4;i++){const e=C*i/4;R.put4(hk,X-(C-e)-6,FB-e-5,F(p.d))}
   if(!v)R.strew(6,[p.b,p.c,p.a],{seed:3,t:4});
   R.one=v; // its two pools are not alike
   if(v)R.strew(1,[p.d,p.b,p.c,p.s],{seed:4,gap:9,mid:900,small:700,B:[ol(M.star6),ol(M.r7),ol(loz(7,[[.3,'c'],[.6,'b'],[1,'a']]))]});else R.scatter(1,{seed:4,gap:8,n:900,l:[{s:M.r5,sym:1,P:[F(p.a,p.b,p.d),F(p.b,p.a,p.d)]},{s:M.dot,sym:1,P:[F(p.a,p.c)]}]})}
  if(v==1){const a0=E*.6,A=E*.27,H=FB*.5,S1=E*.17,S2=FB*.52;R.line([[-a0,0],[a0,0]],p.k,5);R.line([[-a0,0],[a0,0]],p.a,1);
   const chq=(a,b)=>mod(floor(abs(a)/2)+floor(abs(b)/2),4)==0&&mod(abs(a),4)<2&&mod(abs(b),4)<2?p.a:p.d;
   R.shape((a,b)=>st(abs(a)-a0,4)/A+st(b,4)/H<=1,{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[2,p.k]],fill:chq,z:4});const r=min(A,H)*.36;R.shape((a,b)=>st(abs(a)-a0,3)+st(b,3)<=r,{o:[[2,p.k]],i:[[1,p.a],[1,p.k]],fill:p.g,z:5});R.put4(ol(M.r6),a0,0,F(p.a,p.b,p.d));yield;
   // the beetle's antennae and arms above, a pointed foot below
   const e=a0+A;for(const y of[1,-1]){R.line([[e-6,y*3],[e+9,y*8],[e+20,y*8],[e+20,y*14],[e+15,y*14]],p.k,3);for(const x of[-.35,.35])R.line([[a0+x*A,y*H*.66],[a0+x*A,y*(H*.66+11)],[a0+x*A+6,y*(H*.66+11)]],p.k,3);R.line([[-e+4,y*2],[-e-6,y*8],[-e-18,0]],p.k,3)}
   // the flat jamak with crossed lines
   R.shape((a,b)=>abs(a)<=S1&&abs(b)<=S2,{o:[[1,p.k],[2,p.a],[1,p.k]],i:[[3,p.d],[1,p.c]],fill:(a,b)=>{const d=abs(st(abs(a)/S1*S2,5)-st(abs(b),5));return d<3?p.a:d<6?p.b:d<9?p.g:p.d},z:3});R.put(loz(max(6,round(S1*.42)),[[.25,'c'],[.38,'k'],[.62,'b'],[.76,'k'],[1,'a']],1.4),0,0,F(p.b,p.a,p.g));const fl=ol(M.r5);R.put4(fl,S1*.55,0,F(p.g,p.a,p.b));R.put4(fl,0,S2*.6,F(p.b,p.a,p.g));R.put4(M.dia,0,S2*.32,F(p.a,p.c,p.g));yield;
   R.one=1;R.strew(1,[p.a,p.b,p.s,p.d],{seed:4,gap:6,B:[ol(M.r7),ol(M.star6),ol(M.palm)],mid:900,small:900})}
  if(v==2){const c=R.chain(212/R.u),A=c.P*.49,H=FB*.68,q=a=>a-c.near(a)*c.P,cr=k=>(a,b)=>{const x=abs(q(a))/A/k,y=abs(b)/H/k;return(x<=1&&y<=.4)||(x<=.82&&y<=.62)||(x<=.62&&y<=.8)||(x<=.4&&y<=1)};
   R.shape(cr(1),{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[3,p.d],[2,p.a],[1,p.k]],fill:p.g,z:2});R.shape((a,b)=>st(q(a),4)/A+st(b,4)/H<=.6,{o:[[1,p.k]],i:[[2,p.a],[1,p.k],[3,p.b],[1,p.k]],fill:p.c,z:3});R.shape((a,b)=>st(q(a),3)/A+st(b,3)/H<=.32,{i:[[1,p.k],[1,p.a],[1,p.k]],fill:p.d,z:4});c.at.forEach(m=>R.put(ol(M.r7),m,0,F(p.a,p.c,p.t2)));yield;
   const C=FB*.4,cn=(a,b)=>st(FA-abs(a),6)+st(FB-abs(b),6);R.shape((a,b)=>cn(a,b)<=C,{only:[1],i:[[1,p.k],[2,p.a],[1,p.k]],fill:p.s,z:6});R.shape((a,b)=>cn(a,b)<=C*.5,{only:[6],i:[[1,p.k]],fill:p.a,z:6});
   R.scatter(3,{seed:3,gap:2,n:2500,l:[{s:M.star,sym:1,P:[F(p.d,p.a,p.g),F(p.a,p.d,p.b)]},{s:M.dia,sym:1,P:[F(p.d,p.a,p.b)]}]});
   for(const z of[1,2])R.scatter(z,{seed:5,gap:5,n:4000,l:[{s:M.r5,sym:1,P:[F(p.a,p.s,p.d),F(p.b,p.a,p.d),F(p.s,p.a,p.t2),F(p.t2,p.a,p.d)]},{s:M.r4,sym:1,P:[F(p.a,p.b,p.d),F(p.t2,p.a,p.d)]}]});for(const z of[1,2])R.scatter(z,{seed:8,gap:3,n:2500,l:[{s:M.dia,sym:1,P:[F(p.a,p.d,p.t2),F(p.b,p.a,p.d)]},{s:M.bar,sym:1,P:[F(p.s,p.a),F(p.a,p.a)]}]})}
  yield;R.done(v==3?.035:.02);yield}};
/* hooks on the four slanting sides of a lozenge round (m,0) */
const HK=ol(S('.aaaaaa/aaaaaaa/aa...aa/aa...aa/aa.aaaa/aa.aaa./aa...../aa.....')),HS=ol(S('.aaaa/.a..a/.a.../aa.../a....')),
 hooks=(R,m,A,B,n,s,P,d=4)=>{for(let i=1;i<n;i++)for(const x of[1,-1])for(const y of[1,-1])R.put(s,m+x*(A*(1-i/n)+d),y*(B*i/n+d),Array.isArray(P)?P[i%P.length]:P,x,y)};
const L4=[[.25,'c'],[.38,'k'],[.62,'b'],[.76,'k'],[1,'a']];
/* ------------------------------------------------ 6 Baba Heydar: one, two or three great pools */
designs['baba-heydar']={fa:'باباحیدر',en:'Baba Heydar',from:'Baba Heydar',type:'baba-heydar',like:['https://goljaam.icsa.ir/article-1-935-fa.pdf','https://goljaam.icsa.ir/article-1-935-fa.pdf','https://goljaam.icsa.ir/article-1-935-fa.html','https://goljaam.icsa.ir/article-1-935-fa.pdf','https://goljaam.icsa.ir/article-1-935-fa.pdf'],tone:['navy','red','red','blue','brown'],
 dyes:[{k:'#12131F',f:'#23294A',g:'#23294A',t:'#2D3459',u:'#1C213D',d:'#64202A',a:'#E8E0D2',b:'#A5242C',c:'#B98E4A',s:'#6F7F9A',t2:'#A5242C',i:'#EFE8DB'},
  {k:'#14121C',f:'#6E1A20',g:'#A82A2E',t:'#B5383A',u:'#922227',d:'#232C52',a:'#E9E1D1',b:'#64202A',c:'#B98E4A',s:'#4A5C8C',t2:'#C8723A',i:'#EFE8DB'},
  {k:'#12131F',f:'#6A181F',g:'#A5242C',t:'#B2333A',u:'#8E1E25',d:'#23294A',a:'#E8E0D2',b:'#B98E4A',c:'#4C6A98',s:'#64202A',t2:'#C8723A',i:'#EFE8DB'},
  {k:'#12131F',f:'#232C52',g:'#232C52',t:'#2D3763',u:'#1C2443',d:'#A82A2E',a:'#E9E1D1',b:'#C8723A',c:'#6B88B4',s:'#64202A',t2:'#B98E4A',i:'#EFE8DB'},
  {k:'#140E16',f:'#2E1B26',g:'#33202C',t:'#3F2937',u:'#281822',d:'#BE2430',a:'#ECE4D8',b:'#C98A62',c:'#6B88B4',s:'#5A6A4A',t2:'#74202C',i:'#F1EADF'}],
 draw:function*(g,w,h,p,o){if(o.v==4){yield*bab4(g,w,h,p,o);return}const v=o.v,R=loom(g,w,h,p,o,1.4),big=R.HB>130;R.paint(()=>p.g);
  const lz=ol(loz(8,L4)),brk=ol(S('......a/.....aa/....aab/..a..ab/.aaa.bc/aabaacc/.aaa.bc/..a..ab/.s..aab/.ss..aa/..sss.a/....sss/......s','h'));
  const sqb=ol(mk(8,8,(x,y)=>{const m=max(abs(x),abs(y));return m>7?'a':m>6?'k':hypot(x,y)<1.5?'c':hypot(x,y)<3?'k':abs(abs(x)-abs(y))<1.2?'a':'b'}));
  R.frame(v==0?[ln(p.k),{w:25,g:p.d,p:27,sp:[[ol(ros(11)),F(p.a,p.c,p.b)],[ol(loz(10,L4)),F(p.b,p.a,p.g)]],co:[x2(ol(M.star)),F(p.a,p.b,p.c)]},ln(p.k),ln(p.a,2),dots(p.a,[p.b,p.g,p.d,p.c],7,9),ln(p.a,2),ln(p.k)]:
   v==1?[ln(p.k),teeth(p.d,p.a,5,8),ln(p.k),{w:25,g:p.d,p:22,sp:[[brk,F(p.g,p.a,p.c,p.s)],[lz,F(p.a,p.g,p.d)],[brk,F(p.s,p.a,p.g,p.a)],[lz,F(p.g,p.a,p.c)]],co:[x2(ol(M.star)),F(p.g,p.a,p.c)]},ln(p.k),teeth(p.g,p.a,5,8),ln(p.k)]:
   v==2?[ln(p.k),sqs(p.a,[p.g,p.d,p.b],5,7),ln(p.k),{w:27,g:p.d,p:25,sp:[[sqb,F(p.a,p.g,p.b)],[x2(ol(M.r4)),F(p.g,p.a,p.b)],[sqb,F(p.b,p.c,p.a)],[x2(ol(M.r4)),F(p.a,p.c,p.g)]],co:[sqb,F(p.g,p.a,p.b)]},ln(p.k),sqs(p.a,[p.g,p.d,p.b],5,7),ln(p.k)]:
   [ln(p.k),dots(p.k,[p.a,p.b,p.d],5,6),ln(p.k),{w:27,g:p.s,p:26,sp:[[ol(loz(12,[[.18,'c'],[.28,'k'],[.46,'b'],[.56,'k'],[.74,'s'],[.84,'k'],[1,'a']])),{a:p.a,b:p.b,c:p.a,s:p.d}],[ol(loz(12,[[.18,'c'],[.28,'k'],[.46,'b'],[.56,'k'],[.74,'s'],[.84,'k'],[1,'a']])),{a:p.b,b:p.a,c:p.d,s:p.g}],[ol(loz(12,[[.18,'c'],[.28,'k'],[.46,'b'],[.56,'k'],[.74,'s'],[.84,'k'],[1,'a']])),{a:p.c,b:p.d,c:p.a,s:p.g}]],co:[x2(ol(M.star)),F(p.a,p.d,p.b)]},ln(p.k),dots(p.k,[p.a,p.b,p.d],5,6),ln(p.k)]);yield;
  const{FA,FB,E}=R;
  if(v==0){const a0=E*.6,A=E*.3,H=FB*.76,q=a=>abs(a)<a0/2?a:abs(a)-a0,s=max(7,round(H/6)),t=max(7,round(A/6)),in0=k=>(a,b)=>st(q(a),t)/A+st(b,s)/H<=k;
   R.shape((a,b)=>st(E+6-abs(a),t)/A+st(FB-abs(b),s)/H<=.62||abs(a)>E+6,{only:[1],i:[[1,p.k],[2,p.a],[1,p.k]],o:[[1,p.k]],fill:p.b,z:6});
   R.shape(in0(.9),{o:[[1,p.k]],i:[[1,p.k],[3,(a,b)=>abs(a)<a0/2?p.b:p.g],[1,p.k]],fill:(a,b)=>abs(a)<a0/2?p.c:p.a,z:2});yield;
   for(const m of[-a0,0,a0]){const c=!m,r=round(min(A,H)*.24);R.shape((a,b)=>abs(a-m)<=r&&abs(b)<=r,{o:[[1,p.k]],i:[[2,c?p.a:p.b],[1,p.k]],fill:c?p.b:p.g,z:3});R.put(star8(max(6,r-5),L4),m,0,c?F(p.a,p.c,p.g):F(p.a,p.b,p.c));for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){R.put(lz,m+x*(r+13),y*(r+13),c?F(p.b,p.a,p.g):F(p.b,p.g,p.a));R.put(M.leaf,m+x*(r+13)+(y?14:0),y*(r+13)+(x?12:0),F(c?p.g:p.b,p.c));R.put(M.leaf,m+x*(r+13)-(y?14:0),y*(r+13)-(x?12:0),F(c?p.g:p.b,p.c),-1)}}
   // the pointed hats
   for(const x of[1,-1])R.shape((a,b)=>{const d=x*a-a0-A*.93-2;return d>=0&&d<E*.09&&st(b,3)<=max(2,FB*.13*(1-st(d,3)/(E*.1)))},{o:[[1,p.a],[1,p.k]],fill:p.d,z:4});yield;
   R.strew(2,[p.b,p.g,p.d],{seed:5,s:p.g,gap:3,big:0,t:2});R.strew(6,[p.a,p.g,p.c],{seed:5,gap:4,t:3});R.strew(1,[p.a,p.b,p.c,p.s],{seed:9,gap:6,mid:900,small:900})}
  if(v==1){const a0=E*.47,A=E*.46,H=FB*.96,q=a=>abs(a)-a0;
   // two bat-winged pools, joined in the middle
   const bat=(a,b)=>{const x=q(a),y=st(b,4),e=abs(x)/A;if(abs(a)<A*.16)return y<H*.3;const wing=1-max(0,e-.3)/.7*.72,notch=e<.22?.84+.16*(e/.22):1;return e<=1&&y<=H*wing*notch-mod(st(a,2),12)*.35};
   R.shape(bat,{only:[1],o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[3,p.d],[1,p.k]],fill:p.g,z:2});R.paint((a,b,z)=>z==1?p.d:0,3);yield;
   const r=FB*.42,ra=E*.21,hr=k=>(a,b)=>{const x=abs(q(a))/ra/k,y=abs(b)/r/k;return(st(x*20,2)/20+st(y*20,2)/20)<=1.25&&x<=1&&y<=1||(y<=1.35&&x<=.18)};
   R.shape(hr(1),{o:[[1,p.k],[2,p.a],[1,p.k]],i:[[2,p.d],[1,p.k]],fill:p.b,z:4});R.shape((a,b)=>st(q(a),3)/ra+st(b,3)/r<=.62,{o:[[1,p.k]],i:[[2,p.a],[1,p.k]],fill:p.g,z:5});R.put4(x2(M.star),a0,0,F(p.a,p.d,p.c));for(const x of[1,-1])for(const y of[1,-1])for(const e of[1,-1])R.put(HK,x*a0+e*(ra+5),y*7,F(p.a),e,y);yield;
   R.strew(2,[p.a,p.d,p.c,p.b],{seed:4,gap:4,t:1.4});R.strew(3,[p.g,p.a,p.c],{seed:7,gap:4,t:2});R.strew(4,[p.a,p.g,p.c],{seed:7,gap:2,t:2,big:0})}
  if(v>1){const X=min(FA,E+12),d=v==2?p.d:p.g,red=v==2?p.g:p.d,A0=E*(big?.5:.55),H=FB*(v==2?.62:.66);
   // the dark shield that leaves four red corners
   R.shape((a,b)=>{const x=X-abs(a),y=FB-abs(b);return x>=0&&st(x,6)*.85+st(y,5)>FB*.46},{only:[1],o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k]],fill:d,z:2});R.paint((a,b,z)=>z==1?red:0,3);yield;
   const tw=round(H/4.5),pool=v==2?(a,b)=>{const x=abs(a),y=abs(b);return y<=H*(1-max(0,st(x,4)-A0*.62)/(A0*.9))&&x<=A0*.86+(mod(y+tw/2,tw*1.5)<tw*.8?A0*.14:0)}:(a,b)=>{const x=abs(a),y=abs(b),t=round(A0*.17);return y<=H&&x<=A0*.72+(y>H*.76?0:mod(floor(y/7),3)==0?t*1.3:mod(floor(y/7),3)==1?t*.65:0)-max(0,st(y-H*.7,3))*.8};
   const a1=A0*(v==2?1:.95),c1=a1+(E-a1)*.5,r=max(13,min(FB*.2,(E-a1)*.28));R.line([[-c1,0],[c1,0]],p.k,9);R.line([[-c1,0],[c1,0]],p.a,7);R.line([[-c1,0],[c1,0]],red,4);
   R.shape(pool,{o:[[1,p.k],[1,p.a],[1,p.k]],i:[[2,v==2?p.b:p.b],[1,p.k]],fill:red,z:4});
   R.shape((a,b)=>{const x=abs(abs(a)-c1),y=abs(b);return v==2?st(x,3)*.8+st(y,3)<=r:max(x*.7+y*.62,y*1.05)<=r},{o:[[1,p.k],[1,p.a],[1,p.k]],i:[[1,p.k]],fill:red,z:5});R.put4(x2(M.r3),c1,0,F(p.a,v==2?p.b:p.c,p.k));yield;
   // the white star in its heart
   const S1=min(A0*.42,H*.62);if(v==2){for(let i=0;i<8;i++){const t=i*TAU/8,ca=cos(t),sb=sin(t);R.shape((a,b)=>{const x=a*ca+b*sb,y=abs(-a*sb+b*ca);return x>S1*.16&&x<S1&&y<=S1*.17*sin(PI*min(1,(x-S1*.1)/(S1*.95)))+.6},{o:[[1,p.k]],i:[[1,p.a]],fill:p.a,z:7})}R.put(ol(loz(round(S1*.2),[[.4,'b'],[1,'a']])),0,0,F(p.d,p.b))}
   else{for(const s of[1,-1])R.shape((a,b)=>{const y=abs(a-s*b*.55)*.8,x=abs(b+s*a*.55)*.8;return y<S1*.13&&x<S1*.85},{o:[[1,p.k]],i:[[1,p.a]],fill:p.t2,z:7});R.shape((a,b)=>max(abs(b)/.3,abs(a)*.8+abs(b)*.9)<=S1,{o:[[1,p.k]],i:[[2,p.a],[1,p.k]],fill:p.a,z:7});R.put(ol(loz(round(S1*.22),[[.4,'c'],[.7,'b'],[1,'a']])),0,0,F(p.d,p.g,p.b))}
   // small hooked signs in a row near its ends
   for(let i=0;i<max(1,round(H*.6/16));i++)R.put4(HK,A0*.68,8+i*16,i%2?F(p.a):F(v==2?p.b:p.b));yield;
   R.strew(4,[p.a,d,p.b,p.c],{seed:3,gap:4,t:1.4});R.strew(2,v==2?[p.b,p.g,p.a,p.c]:[p.a,p.b,p.d,p.c],{seed:6,gap:5,t:1.3});R.strew(3,[p.a,d,p.b],{seed:8,gap:4,t:3})}
  yield;R.done();yield}};
/* ------------------------------------------------ 7 Kharaqan */
Object.assign(M,{sqbird:mk(13,14,(x,y)=>{const m=max(abs(x),abs(y-3));if(m<=7)return m==7?'a':m==6?'k':m==5?'b':m==4?'b':['c','b','d','c'][mod((x+8>>1)+(y+8>>1)*2,4)];if(x>=4&&x<=7&&y>=-13&&y<-4)return x==4||x==7?'a':'c';if(x>=5&&x<=11&&y>=-14&&y<=-10)return x==9&&y==-12?'k':'a';if(x>11&&y==-12)return'd';if(x<-8&&x>-13&&y>=-4&&y<=8&&mod(y,3)==0)return'a';if(x==-8&&y>=-4&&y<=8)return'c';if(y>10&&(abs(x)==3||abs(x)==4||(y==14&&abs(x)<7&&abs(x)>2)))return'd';return 0}),
 lefttree:S('...........a/..........aba/...........a/...........s/...a.......s/..aba......s/...a.s.....s/.....s....s/......s..ss/.......ssss/.........ss/.a.........s/aba........s/.a.s.......s/...s......s/....s...sss/.....sssss/.........s/..a........s/.aba.......s/..a.s......s/....s....ss/.....ssssss/..........s/...........s/..........ss/.........sss/........ssss'.replace('..........aba','..........ab').replace('/.......ssss/','/.......sssss/').replace('/......s..ss/','/......s...ss/').replace('/.........ss/','/..........ss/').replace('/...s......s/','/...s.......s/').replace('/....s...sss/','/....s....sss/').replace('/.....sssss/','/.....sssssss/').replace('/.........s/','/...........s/').replace('/....s....ss/','/....s.....ss/').replace('/.....ssssss/','/.....sssssss/').replace('/..........s/','/...........s/'),'h')});
designs['kharaqan']={fa:'خرقان',en:'Kharaqan',from:'Kharaqan',type:'kharaqan',like:['https://khazairugcleaning.com/rug-ebooklets/iran/kharaqan-rugs/',null,null,null,'https://paymanonline.ir/%D9%86%DA%AF%D8%A7%D9%87%DB%8C-%D8%A7%D8%AC%D9%85%D8%A7%D9%84%DB%8C-%D8%A8%D9%87-%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE%DA%86%DB%80-%D8%AD%D8%B6%D9%88%D8%B1-%D8%A7%D8%B1%D9%85%D9%86%DB%8C%D8%A7%D9%86-%D8%AF/'],tone:['gold','brown','black','ivory','green'],
 dyes:[{k:'#14131E',f:'#1D2743',g:'#B08650',t:'#BB935F',u:'#A07744',d:'#1D2743',a:'#DDCFC4',b:'#84292A',c:'#4E7698',s:'#6B5230',t2:'#CC8A34',i:'#E9DDCB'},
  {k:'#141615',f:'#5C1D18',g:'#7E2A22',t:'#8B362D',u:'#6D231C',d:'#1B2622',a:'#DDCFC4',b:'#CC8A34',c:'#3E7F9C',s:'#A02A2E',t2:'#C98078',i:'#E9DDCB'},
  {k:'#0E1020',f:'#1A1E33',g:'#1A1E33',t:'#242A45',u:'#141829',d:'#A02A2E',a:'#DDCFC4',b:'#CC8A34',c:'#2B5A7E',s:'#6E7F5A',t2:'#8A5F3C',i:'#E9DDCB'},
  {k:'#171522',f:'#6E1E22',g:'#DDCFC4',t:'#E8DCD2',u:'#CEBEB1',d:'#1A1E33',a:'#A02A2E',b:'#CC8A34',c:'#2B5A7E',s:'#8A5F3C',t2:'#C9713A',i:'#F0E6DA'},
  {k:'#0B0F10',f:'#16282A',g:'#142022',t:'#1C2C2E',u:'#0F1819',d:'#1D4A58',a:'#B5322C',b:'#CC9048',c:'#2F6A86',s:'#4E7236',t2:'#D0625A',i:'#EFE4CC'}],
 draw:function*(g,w,h,p,o){if(o.v==4){yield*kha4(g,w,h,p,o);return}const v=o.v,R=loom(g,w,h,p,o,1.35,v==3),big=R.HB>140;R.paint(()=>p.g);const lz=ol(loz(7,L4)),brk=ol(S('.a.....a/aaa...aa/.aba.aab/..abaabb/...aabbc/....abcc/.s..aabb/sss..aaa/.s.s..a./...ssss./.....ss.'.replace(new RegExp('/.s.s..a./'),'/.s.s..aa/').replace('...ssss.','...sssss').replace('.....ss.','......ss'),'h'));
  R.frame(v==0?[ln(p.k),zig(p.g,p.b,p.k,7,12,p.a),ln(p.k),{w:23,g:p.d,p:24,f:vine(p.t2,p.k,23,.6),sp:[[ol(M.r8),F(p.b,p.a,p.g)],[ol(M.palm),F(p.g,p.b,p.a,p.c)],[ol(M.r8),F(p.a,p.c,p.b)],[ol(M.palm),F(p.b,p.a,p.g,p.c)]],co:[ol(M.r8),F(p.g,p.b,p.a)]},ln(p.k),zig(p.b,p.a,p.k,7,12,p.d),ln(p.k)]:
   v==1?[ln(p.k),bars([p.b,p.d,p.b,p.k],3,3),ln(p.k),{w:21,g:p.d,p:22,f:vine(p.s,p.k,21,.6),sp:[[ol(M.r7),F(p.t2,p.s,p.a)],[brk,F(p.b,p.s,p.a,p.c)]],co:[ol(M.r7),F(p.b,p.s,p.a)]},ln(p.k),zig(p.d,p.a,p.k,10,14,p.c),ln(p.k),bars([p.b,p.k],2,4),ln(p.k)]:
   v==2?[ln(p.k),zig(p.a,p.d,p.a,8,14),ln(p.k),{w:23,g:p.g,p:24,sp:[[brk,F(p.d,p.b,p.a,p.t2)],[S('aa.......aa/aba.....aba/.abb...bba./..abbbbba../...accca.../....aaa..../.....s...../...sssss...'),F(p.b,p.t2,p.d,p.a)],[brk,F(p.b,p.d,p.a,p.t2)],[S('aa.......aa/aba.....aba/.abb...bba./..abbbbba../...accca.../....aaa..../.....s...../...sssss...'),F(p.d,p.b,p.a,p.t2)]],co:[ol(M.star6),F(p.b,p.d,p.a)]},ln(p.k),zig(p.a,p.d,p.a,8,14),ln(p.k)]:
   [ln(p.k),{w:15,g:p.a,p:16,sp:[p.i,p.b,p.d,p.c].map((c,i)=>[ol(loz(5,[[.3,'c'],[.6,'b'],[1,'a']])),F(c,i%2?p.d:p.a,p.i)]),co:[ol(M.star),F(p.i,p.d,p.b)]},ln(p.k),{w:13,g:p.d,p:15,f:turns((s,t,P,cor)=>{const e=cor?0:(tri(s,P*2)-.5)*8,d=t-6-e;return abs(d)<1?p.b:abs(d)<2.2?p.i:0}),sp:[[M.dia,F(p.a,p.b,p.i)]],co:[M.star,F(p.a,p.i,p.b)]},ln(p.k),{w:15,g:p.a,p:16,sp:[p.b,p.i,p.c,p.d].map((c,i)=>[ol(loz(5,[[.3,'c'],[.6,'b'],[1,'a']])),F(c,i%2?p.a:p.i,p.d)]),co:[ol(M.star),F(p.i,p.d,p.b)]},ln(p.k)]);yield;
  const{FA,FB,E}=R;
  if(v==0){const A=E*(big?.86:1),H=FB*.9,cut=.5,md=k=>(a,b)=>st(b,5)/H<=k&&st(a,5)/A+st(b,5)/H*cut<=k;
   const X=min(FA,E+30);R.shape((a,b)=>(st(X-abs(a),5)/A+st(FB-abs(b),5)/H*cut*1.1)<=.44*(1)||abs(a)>X,{only:[1],o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[2,p.t2],[1,p.k]],fill:p.b,z:6});
   R.shape(md(.94),{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[3,p.b],[1,p.k]],fill:p.d,z:2});for(let i=1;i<5;i++){const y=H*.94*i/5;R.put4(HK,A*(.94-y/H*cut)+4,y,F(i%2?p.b:p.d))}yield;
   R.shape(md(.6),{o:[[1,p.k]],i:[[1,p.k],[4,(a,b)=>mod(abs(a)+abs(b),8)<4?p.a:p.b],[1,p.k]],fill:p.b,z:3});for(let i=1;i<4;i++){const y=H*.6*i/4;R.put4(HK,A*(.6-y/H*cut)+4,y,F(p.g))}R.shape(md(.3),{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k]],fill:p.g,z:4});R.put(x2(ol(M.r5)),0,0,F(p.b,p.d,p.a));yield;
   const an=[{a:p.a,b:p.b,c:p.t2,e:p.k},{a:p.t2,b:p.d,c:p.a,e:p.k},{a:p.c,b:p.a,c:p.t2,e:p.k}];
   R.scatter(2,{seed:5,gap:4,n:900,l:[{s:ol(M.bird),up:1,P:an},{s:ol(M.goat),up:1,P:an}]});R.strew(2,[p.a,p.b,p.c,p.g],{seed:7,gap:3,s:p.c});R.strew(3,[p.a,p.g,p.d],{seed:4,gap:3,t:1.5});R.strew(4,[p.b,p.d,p.a],{seed:3,gap:2,t:2,big:0});R.strew(6,[p.a,p.g,p.d,p.c],{seed:2,gap:4,t:3});R.strew(1,[p.b,p.d,p.a],{seed:9,gap:3,t:3})}
  if(v==1){const A=E*(big?.92:.86),H=FB*.94,ins=k=>(a,b)=>st(a,3)/A+st(b,3)/H<=k;
   R.shape(ins(1),{o:[[1,p.k]],i:[[1,p.k],[2,p.b],[1,p.k]],fill:p.d,z:2});for(const x of[1,-1])R.put(ol(loz(5,[[.4,'b'],[1,'a']])),x*(A+8),0,F(p.b,p.s));
   const jg=k=>(a,b)=>st(a,4)/A+st(b,4)/H<=k-(mod(floor(abs(a)/4)+floor(abs(b)/3),3)==0?.035:0);R.shape(jg(.5),{o:[[2,p.k],[1,p.b]],i:[[1,p.k]],fill:p.s,z:3});R.shape(jg(.27),{i:[[1,p.k],[2,p.a],[1,p.k]],fill:p.c,z:4});R.put(x2(M.r4),0,0,F(p.a,p.b,p.s));yield;
   // the red plant near the tip, one stem and two slanting branches
   const t0=A*.53,L=A*.36;for(const x of[1,-1]){R.line([[x*t0,0],[x*(t0+L*.8),0]],p.s,3);for(const y of[1,-1]){R.line([[x*(t0+L*.15),0],[x*(t0+L*.42),y*H*.19]],p.s,3);R.line([[x*(t0-L*.1),0],[x*(t0-L*.02),y*H*.33]],p.s,2);R.put(ol(x2(M.bud)),x*(t0+L*.42),y*H*.2,F(p.t2,p.a,p.b,p.s),x,y);R.put(ol(M.palm),x*(t0-L*.02),y*H*.33,F(p.s,p.b,p.a,p.c),1,-y)}R.put(ol(M.palm),x*(t0+L*.72),0,F(p.t2,p.s,p.b,p.s),1,-x,1)}yield;
   R.scatter(2,{seed:3,gap:3,n:2500,l:[{s:M.bot,P:[F(p.a,p.s,p.b),F(p.a,p.c,p.t2)].map(q=>({...q,d:p.k}))}]});R.strew(2,[p.a,p.b,p.t2,p.s],{seed:3,gap:3,big:0,t:2});
   R.strew(3,[p.a,p.d,p.b],{seed:3,gap:2,t:2});
   // the square birds, face to face in the corners
   const B=ol(M.sqbird),BP={a:p.t2,b:p.c,c:p.s,d:p.b},free=(a,b)=>R.free(R.sa*a,R.sb*b,R.V?15:14,R.V?14:15,1,1),C=[];for(let b=FB-17;b>FB*.3;b-=32)for(let a=min(FA,E*1.6)-17;a>0;a-=33)C.push([round(a),round(b)]);
   C.forEach(([a,b],i)=>{if(!free(a,b))return;for(const x of[1,-1])for(const y of[1,-1])R.stand(B,x*a,y*b,i%2?BP:{a:p.a,b:p.c,c:p.s,d:p.b},(i%2?1:-1)*(R.V?y:x))});yield;
   R.scatter(1,{seed:4,gap:3,n:2500,l:[{s:ol(M.goat),up:1,P:[{a:p.b,b:p.s,c:p.a,e:p.k}]},{s:ol(M.r5),sym:1,P:[F(p.g,p.k,p.a),F(p.b,p.k,p.a)]},{s:M.bot,P:[{a:p.a,b:p.c,c:p.b,d:p.k}]}]});R.strew(1,[p.b,p.a,p.c,p.t2],{seed:6,gap:2,big:0,t:2});
   // the little yellow cross at the tips of the lozenge
   const oz=ol(loz(5,[[1,'a']])),cr=ol(S('......aaa..../......aaa..../......aaa..../.......a...../.......a..aaa/aaaaaaaaaaaaa','v'));for(const x of[1,-1]){R.put(oz,x*(A+8),0,{a:p.g,'#':p.g});wipe(R,x>0?A+3:-A-15,x>0?A+15:-A-3,-6,6,p.g);R.put(cr,x*(A+8),0,F(p.b),x)}}
  if(v==2){const c=R.chain(205/R.u),A=c.P*.34,H=FB*.5,q=a=>a-c.near(a)*c.P;R.line([[-FA+8,0],[FA-8,0]],p.k,7);R.line([[-FA+8,0],[FA-8,0]],p.a,5);R.line([[-FA+8,0],[FA-8,0]],p.d,3);
   const dt=(a,b)=>mod(abs(round(a))+abs(b),4)<2?p.a:p.t2;R.shape((a,b)=>st(q(a),3)/A+st(b,3)/H<=1,{o:[[1,p.k]],i:[[1,p.k],[2,dt],[1,p.k]],fill:p.d,z:2});yield;
   const ram=ol(x2(M.horn));c.at.forEach(m=>{for(const y of[1,-1]){R.put(ram,m,y*(H+9),F(p.d),1,-y);R.put(ol(M.star),m,y*(H+2),F(p.b,p.a,p.d))}
    const r=max(9,round(min(A,H)*.3));R.put(shp(r,r,(x,y)=>max(abs(x),abs(y),(abs(x)+abs(y))/1.42)<=r,[[1,'k']],'a'),m,0,F(p.a));R.put(ros(max(6,r-3)),m,0,{a:p.c,b:p.d,c:p.b,k:p.a});
    for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){R.line([[m+x*r,y*r],[m+x*(r+9),y*(r+9)]],p.b,1);R.put(M.r3,m+x*(r+10),y*(r+10),F(p.a,p.b,p.c))}});
   const n=max(8,round(c.P*.12));for(let i=-c.m-1;i<=c.m;i++){const a=(i+.5)*c.P;if(abs(a)>FA-4)continue;R.shape((x,b)=>st(x-a,2)*1.1+st(b,2)<=n*1.35,{o:[[1,p.k]],i:[[1,dt],[1,p.k]],fill:p.d,z:3});{const e=round(n*.86),bx=round(e*.3),m=round(a);for(const[q,w]of[[p.k,1],[p.c,0]])for(let x=-e-1;x<=e+1;x++)for(let b=-e-1;b<=e+1;b++){const X=abs(x),Y=abs(b),l=max(X,Y),t=min(X,Y);if(l<=e+w*.5&&(t<=(e>14?1:.5)+w||(l>=e-bx-w&&t<=e-l+w)))R.set(m+x,b,q,1)}}yield}yield;
   // upright trees: tall red ones by the border, shorter ones with blue buds further in
   const T1=ol(M.lefttree),T2=ol(M.tree),y0=FB-(R.V?14:18);for(let i=-2*c.m-2;i<=2*c.m+2;i++){const a=i*c.P/2;if(abs(a)>FA-15||(!big&&!mod(i,2)))continue;for(const y of[1,-1]){const odd=mod(i,2);R.stand(odd?T1:T1,a,y*(odd?FB*.66:y0),odd?F(p.a,p.d,p.d,p.d):F(p.b,p.a,p.d,p.d))}}
   for(let i=-2*c.m-2;i<=2*c.m+1;i++){const a=(i+.5)*c.P/2;if(abs(a)>FA-14)continue;for(const y of[1,-1])R.stand(T2,a,y*(FB*.78),F(p.c,p.a,p.c,p.s))}
   R.shape((a,b)=>st(FA-abs(a),4)+st(FB-abs(b),4)<=22,{only:[1],i:[[1,p.k]],fill:p.a,z:6});R.strew(2,[p.a,p.b,p.c],{seed:3,gap:2,big:0,t:1});R.strew(1,[p.a,p.b,p.d,p.c],{seed:9,gap:6,t:1,big:0})}
  if(v==3){R.m2=1;const n0=max(1,round(2*FA/(big?178:160))),P=2*FA/n0;
   // navy half leaves push in from the sides
   R.shape((a,b)=>{const x=FA-abs(a),y=abs(mod(b+FB,38)-19);return x>=0&&x<=16*(1-(y/19)**1.6)-mod(y,5)*.7},{only:[1],i:[[1,p.k]],o:[[1,p.b]],fill:p.d,z:6});yield;
   const bl=(q)=>shp(q,round(q*1.05),(x,y)=>{const t=(y/q+1)/2,W=t<.35?.55+.45*(t/.35):t<.72?1:1-(t-.72)/.28*.85,top=y<-q+7&&mod(x+q,9)<7-(y+q);return abs(x)<=q*W-mod(y+40,6)*.6&&!(y<-q*.5&&abs(abs(x)-q*.42)<(-q*.5-y)*.55)},[[1,'k']],(x,y,d)=>{const s=abs(x)/q,r=y/q;return s<.16&&r>-.7?(r<.45?'b':'k'):s<.22?'k':s<.44&&r>-.35+s?(mod(y+round(abs(x)),7)<2?'k':'d'):s<.5&&r>-.3?'c':mod(y-round(abs(x)*.6)+40,8)<1?'k':'a'});
   const Q=round(min(P*.155,FB*.25)),big1=ol(bl(Q),'k'),big2=ol(bl(round(Q*.76)),'k'),fe=(l,w0)=>shp(l,w0+2,(x,y)=>{const t=(x+l)/(2*l),b=y-3*sin(t*PI*1.2);return abs(b)<=(w0*sin(PI*t**.75)+.6)*(1-.4*mod(x+99,5)/5)},[[1,'k']],(x,y)=>abs(y-3*sin((x+l)/(2*l)*PI*1.2))<1?'b':'a'),lf=fe(round(Q*.95),6);
   for(let i=0;i<n0;i++){const f=i%2?-1:1,X=round(-FA+(i+.5)*P),tx=X+f*P*.05,br=(y,dx,dy)=>[[tx,y*FB],[tx+f*dx*P,(y+dy)*FB]];
    const L=[[.62,-.3,-.18,1],[.3,.27,-.2,2],[-.02,-.29,-.2,2],[-.3,.26,-.2,1],[-.55,-.24,-.14,2]];
    for(const[y,dx,dy]of L)for(const[c,m]of[[p.k,5],[p.a,3]])R.line(br(y,dx,dy),c,m);R.line([[tx,FB-2],[tx,-FB*.64]],p.k,7);R.line([[tx,FB-2],[tx,-FB*.64]],p.a,4);
    const C=[{a:p.a,b:p.b,c:p.i,d:p.d},{a:p.a,b:p.i,c:p.b,d:p.s},{a:p.t2,b:p.d,c:p.i,d:p.a}];
    L.forEach(([y,dx,dy,z],k)=>R.put(z==1?big1:big2,tx+f*dx*P,(y+dy)*FB-4,C[(k+i)%3],f,1));R.put(big2,tx,-FB*.7,C[(i+1)%3]);
    // long toothed leaves between the blossoms
    for(const[dx,y,s]of[[.23,.46,1],[-.25,.83,-1],[-.26,.08,-1],[.26,-.17,1],[.2,.76,1]])R.put(lf,tx+f*dx*P,y*FB,F(abs(y)<.13?p.c:p.d,p.b),f*s,s>0?1:-1);
    if(i%3==2)yield}
   yield;const an=[{a:p.b,b:p.a,c:p.d,e:p.k},{a:p.d,b:p.i,c:p.b,e:p.i},{a:p.a,b:p.i,c:p.d,e:p.i}];R.scatter(1,{seed:5,gap:3,one:1,n:110,l:[{s:ol(M.goat),up:1,P:an}]});R.scatter(1,{seed:6,gap:2,one:1,n:3500,l:[{s:M.four,P:[F(p.b,p.a,p.d),F(p.a,p.b,p.d),F(p.c,p.b,p.a)]},{s:HS,P:[F(p.b),F(p.t2)]},{s:M.star,P:[F(p.a,p.b,p.d)]}]});R.scatter(1,{seed:7,gap:2,one:1,n:2500,l:[{s:M.dot,P:[F(p.b,p.a),F(p.d,p.b)]}]})}
  yield;R.done();yield}};
/* ------------------------------------------------ 8 Taleqan */
const TURT=S('...a.a.../aa.aaa.aa/.abbbbba./.abcbcba./aabbcbbaa/.abcbcba./.abbbbba./aa.aaa.aa/....a....'),COMB=n=>mk(n*3+1,5,(x,y)=>y>=3?'a':mod(x,6)<2||mod(x,6)>4?(mod(floor((x+300)/6),2)?'a':'b'):0);
designs['taleqan']={fa:'طالقان',en:'Taleqan',from:'Taleqan',type:'taleqan',like:['https://dyadartisans.com/rugs/antique-persian-rugs/antique-taleghan-double-tree-of-life-carpet-c-1910','https://ensani.ir/fa/article/download/331119','https://turkestan.es/en/blog/virtual-visit-nomadic-looms-collection/','https://ensani.ir/fa/article/download/331119','https://losangeleshomeofrugs.com/collections/taleghan/'],tone:['copper','navy','orange','black','red'],
 dyes:[{k:'#0F1022',f:'#6E2A16',g:'#12132A',t:'#1C1E3A',u:'#0F1022',d:'#6E5236',a:'#D07A3C',b:'#E0CFA8',c:'#3A4F86',s:'#8E9474',t2:'#6B4A48',i:'#E6DAC2'},
  {k:'#0C0E1C',f:'#171A30',g:'#171A30',t:'#22263F',u:'#111426',d:'#7B5B3F',a:'#DED3BE',b:'#C4622F',c:'#6F8FA8',s:'#7B5B3F',t2:'#8E3A2A',i:'#E8DFCC'},
  {k:'#1C1524',f:'#4F3352',g:'#6B4A6E',t:'#79577C',u:'#5C3E5F',d:'#2E3E66',a:'#D2702B',b:'#DED3BE',c:'#8FB0C6',s:'#6F7F68',t2:'#3F5F8C',i:'#EAE0CB'},
  {k:'#0C0D1A',f:'#14162A',g:'#14162A',t:'#1F2239',u:'#0F1120',d:'#7B5B3F',a:'#DED3BE',b:'#C4622F',c:'#6F8FA8',s:'#7B5B3F',t2:'#8E3A2A',i:'#E8DFCC'},
  {k:'#15101E',f:'#1E1D3C',g:'#23223F',t:'#2D2C50',u:'#1A1932',d:'#2F6B4E',a:'#C22532',b:'#6A1626',c:'#33277A',s:'#94664A',t2:'#DD962F',i:'#EBDDB4'}],
 draw:function*(g,w,h,p,o){if(o.v==4){yield*tal4(g,w,h,p,o);return}const v=o.v,R=loom(g,w,h,p,o,1.35),big=R.HB>130;R.paint(()=>p.g);const an=L=>L.map(c=>({a:c,b:c==p.b?p.a:p.b,c:p.c,e:p.k})),lz=ol(loz(7,L4));
  if(v==0){const W=big?49:R.HB*R.u<125?21:41,O1='#D07A3C',O2='#B24A26',spine=ol(S('.....aaa..../...aaabaa.../.aaabbbaaa../aaabbbbbaaaa/.aaabbbaaa../...aaabaa.../.....aaa....')),qd=mk(4,4,(x,y)=>x==0||y==0?'k':(x*y>0)?'a':'b');
   R.frame([ln(p.k),{w:13,g:p.d,p:16,sp:[[qd,F(p.c,'#8FA2B8')],[qd,F('#8FA2B8',p.c)]],co:[M.star,F(p.c,p.b,p.a)]},ln(p.k),ln(p.b),{w:W,g:O1,p:17,f:(s,t,P,cor,H)=>{const q=H-abs(s),m=(W-1)/2,e=.5+.5*sin(q*.021+1.3)*cos(q*.047+1.2);if(abs(t-m)<1.2)return'#1D2850';return T(e>.62?O2:e>.38?'#C2632F':O1,mod(floor(t/3)+floor(abs(s)/9),5)==0?-.018:0)},sp:[0]},ln(p.b),ln(p.k),{w:13,g:p.d,p:16,sp:[[qd,F(p.c,'#8FA2B8')],[qd,F('#8FA2B8',p.c)]],co:[M.star,F(p.c,p.b,p.a)]},ln(p.k)],1);
   // paired blue leaves, set like a spine
   {const d0=17+(W-1)/2,ea=R.HA-d0,eb=R.HB-d0,L=shp(4,round(W*.2),(x,y)=>{const t=(y/round(W*.2)+1)/2;return abs(x-(t-.5)*3)<=4*sin(PI*(.12+.8*t))**.8},[[1,'k']],(x,y)=>abs(x)<1?'b':'a'),P={k:'#10132A',a:'#26356B',b:'#6F86B4'},off=round(W*.24);
    const row=(H,f)=>{const n=round(H/14),q=H/n;for(let i=0;i<n;i++)f((i+.5)*q)};
    row(ea-W*.3,s=>{for(const x of[1,-1])for(const y of[1,-1])for(const z of[1,-1])R.put(L,x*s,y*(eb+z*off),P,x,z)});row(eb-W*.3,s=>{for(const x of[1,-1])for(const y of[1,-1])for(const z of[1,-1])R.put(L,x*(ea+z*off),y*s,P,z,y,1)});for(const x of[1,-1])for(const y of[1,-1])R.put(ol(M.star6),x*ea,y*eb,F('#26356B',p.b,p.a))}yield;
   const{FA,FB,E}=R,X=min(FA,E+20);
   // the eye in the middle
   const H=FB*.62,A=E*(big?.17:.2);R.shape((a,b)=>st(a,3)/A*.75+st(b,3)/H*.6<=.75&&abs(b)<=H,{o:[[1,p.k],[1,p.b],[1,p.k]],i:[[2,p.d],[1,p.k]],fill:p.t2,z:2});R.shape((a,b)=>st(a,3)/A+st(b,3)/H<=.55,{o:[[1,p.k]],i:[[1,p.b],[1,p.k]],fill:'#3A4F86',z:3});R.put(ol(M.star),0,0,F(p.b,p.a,p.t2));for(const y of[1,-1])for(const q of[0,.45,-.45])R.put(M.leaf,q*A,y*(H+9),F(p.s,p.b),1,y,1);
   // two trees that grow from the ends towards it
   const a0=X-13,a1=A+14,L=a0-a1,st1=(P,c,n)=>{for(const x of[1,-1])for(const y of[1,-1])R.line(P.map(([a,b])=>[x*a,y*b]),c,n)};
   const cm=COMB(max(2,round(FB*.75/9)));for(const x of[1,-1])R.put(cm,x*(X-6),0,F(p.a,p.c),1,-x,1);
   st1([[a0,0],[a1,0]],p.k,4);st1([[a0,0],[a1,0]],p.a,2);
   // the long sage leaf on the stem, folded leaves at the foot
   const c1=a0-L*.36;R.shape((a,b)=>{const t=(abs(a)-c1)/(L*.3);return abs(t)<=1&&st(b,1)<=max(1,FB*.17*sin(PI*((t+1)/2)**.8))-mod(abs(round(a)),6)*.5},{o:[[1,p.k]],i:[[1,p.b],[1,p.k]],fill:(a,b)=>abs(b)<1?p.b:mod(abs(a)+abs(b),7)<1.5?T(p.s,-.1):p.s,z:4});
   for(const x of[1,-1])for(const y of[1,-1]){for(const[d,e]of[[.03,.3],[.1,.5]])R.put(ol(x2(M.leaf)),x*(a0-L*d),y*FB*e*.75,F(p.s,p.b),-x,y);}
   const fl=ol(mk(4,4,(x,y)=>hypot(abs(x)-2,abs(y)-2)<=2.2?'a':x==0&&y==0?'c':abs(x)+abs(y)<2?'c':0)),Q=[F(p.a,0,p.b),F(p.b,0,p.a),F('#9A7A54',0,p.b)];
   [[.3,.48],[.5,.62],[.68,.52],[.84,.36],[.96,.2]].forEach(([t,b],i)=>{const s=a0-L*t,B=b*FB;st1([[s,0],[s-L*.07,B*.55],[s-L*.07,B]],p.k,3);st1([[s,0],[s-L*.07,B*.55],[s-L*.07,B]],p.a,1);st1([[s-L*.05,B*.5],[s-L*.14,B*.62]],p.a,1);R.put4(fl,s-L*.07,B+3,Q[i%3]);R.put4(fl,s-L*.15,B*.66,Q[(i+1)%3]);R.put4(M.r3,s-L*.02,B*.62,Q[(i+2)%3])});yield;
   // stiff plants with striped square blossoms, sprays of berries
   const pl=ol(S('aaaaaaaa..../abababab..../aaaaaaaas.../bbbbbbbbssss/aaaaaaaas.../abababab..../aaaaaaaa....'));for(const[t,b]of big?[[.2,.8],[.45,.86],[.7,.8],[.92,.6]]:[[.2,.78],[.58,.86],[.86,.72]])for(const x of[1,-1])for(const y of[1,-1])R.put(pl,x*(a0-L*t),y*FB*b,{a:p.a,b:t>.4?p.t2:p.c,s:p.s},x,y);
   R.scatter(1,{seed:3,gap:3,n:2500,l:[{s:S('a.a.a/.sss./a.s.a/.sss./..s..'),P:[F(p.a,p.a,p.a,p.s),F(p.b,p.b,p.b,p.s)]},{s:M.star,sym:1,P:[F(p.c,p.b,p.a),F(p.t2,p.a,p.b)]}]});R.scatter(1,{seed:4,gap:2,n:2500,l:[{s:M.dia,sym:1,P:[F(p.a,p.c,p.b),F(p.c,p.b,p.a)]},{s:M.dot,sym:1,P:[F(p.b,p.a)]}]});yield;R.done(.045);yield;return}
  R.frame(v==1?[ln(p.k),zig(p.g,p.a,p.k,7,10,p.t2),ln(p.k),{w:21,g:p.d,p:18,sp:[[ol(star8(7)),F(p.a,p.t2,p.g)],[ol(star8(7)),F(p.b,p.a,p.g)],[ol(star8(7)),F(p.c,p.g,p.a)]],co:[ol(star8(7)),F(p.a,p.g,p.b)]},ln(p.k),dots(p.g,[p.a,p.b,p.c,p.t2],7,7),ln(p.a),ln(p.k)]:
   v==2?[ln(p.k),teeth(p.d,p.c,5,8),ln(p.k),{w:21,g:p.a,p:22,sp:[[ol(TURT),F(p.d,p.b,p.g)],[ol(TURT),F(p.g,p.b,p.d)],[ol(TURT),F(p.s,p.b,p.d)]],co:[ol(M.star6),F(p.d,p.b,p.a)]},ln(p.k),zig(p.d,p.c,p.k,8,10,p.s),ln(p.k)]:
   [ln(p.k),zig(p.t2,p.a,p.k,8,12,p.g),ln(p.k),{w:23,g:p.a,p:14,sp:[p.t2,p.g,p.b,p.d].map((c,i)=>[M.bot,{a:c,b:p.a,c:[p.b,p.c,p.t2,p.a][i],d:p.a,k:p.k}]),co:[ol(M.r7),F(p.t2,p.b,p.g)]},ln(p.k),zig(p.g,p.c,p.k,8,12,p.t2),ln(p.k)]);yield;
  const{FA,FB,E}=R;
  if(v==1){// the panels of Aliyeh: two on the whole carpet, a row of them on a long one
   const n=o.full||big?2:max(1,round(2*FA/(228/R.u))|1),P=2*FA/n,ct=Array.from({length:n},(_,i)=>round((i-(n-1)/2)*P)),q=a=>{let i=floor((a+FA)/P);i=max(0,min(n-1,i));return a-ct[i]},U=P/2-5,V=FB-4;
   R.shape((a,b)=>abs(q(a))<=U&&abs(b)<=V,{o:[[1,p.a],[1,p.k],[1,p.b]],i:[[1,p.k],[1,p.a],[2,p.k]],fill:p.g,z:2});
   const A=U*.93,H=V*.93,tooth=(a,b)=>mod(floor(abs(b)/3)+floor(abs(q(a))/3),3)==0?.05:0;
   R.shape((a,b)=>st(q(a),6)/A+st(b,6)/H<=1.12-tooth(a,b)&&abs(b)<H*.97&&abs(q(a))<A*.97,{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[3,p.b],[1,p.k]],fill:p.t,z:3});yield;
   let k=.74,i=0;const L=[[p.a,p.t2],[p.c,p.g],[p.a,p.b],[p.d,p.g],[p.a,p.t2]];for(;k>.12;k-=.145,i++){const K0=k;R.shape((a,b)=>st(q(a),4)/A+st(b,4)/H<=K0,{o:[[1,p.k]],i:[[2,L[i][0]],[1,p.k]],fill:L[i][1],z:4+min(i,3)})}
   const r=max(4,round(min(A,H)*.075));for(const c of ct){R.shape((a,b)=>abs(a-c)<=r&&abs(b)<=r,{o:[[1,p.k]],fill:p.a,z:8});R.put(M.r3,c,0,F(p.t2,p.b,p.g));const cb=COMB(4);for(const x of[1,-1])for(const y of[1,-1])R.put(cb,c+x*(U-13),y*V*.42,F(p.a,p.c),1,-x,1)}yield;
   const mm=(s,a,b,P)=>{for(const c of ct)for(const x of[1,-1])for(const y of[1,-1])R.put(s,c+x*a,y*b,P,x,y)};mm(ol(M.r6),U*.8,V*.8,F(p.a,p.b,p.g));mm(M.star,U*.62,V*.86,F(p.b,p.a,p.g));mm(M.dia,U*.86,V*.6,F(p.c,p.a,p.b));mm(M.dia,U*.5,V*.9,F(p.c,p.a,p.b));
   for(const[t,s]of[[.5,lz],[.25,ol(M.star)],[.76,ol(M.star)]])mm(s,A*.9*t,H*.9*(1-t),t==.5?F(p.a,p.t2,p.b):F(p.c,p.b,p.a));R.strew(3,[p.a,p.b,p.c],{seed:4,gap:2,big:0,t:1.4});R.strew(2,[p.a,p.b,p.c],{seed:7,gap:2,big:0,t:1.4})}
  if(v==2){// several toothed lines run one after another round a single medallion
   const A=E*(big?.64:.72),H=FB*.9,z=(a,b)=>mod(floor((abs(a)*H/A+300-abs(b))/5),2)?.045:0,ins=k=>(a,b)=>max(abs(b)/H,abs(a)/A*.72+abs(b)/H*.5)<=k-z(a,b)&&abs(b)<=H*k*.92;
   [[1,p.c,p.d],[.88,p.b,p.d],[.77,p.c,p.t2],[.66,p.b,p.a],...(R.HB<80?[[.52,p.c,p.g]]:[[.42,p.c,p.t2],[.3,p.b,p.s],[.235,p.c,p.g]])].forEach(([k,c,f],i)=>R.shape(ins(k*.97),{o:[[1,p.k]],i:[[2,c],[1,p.k]],fill:f,z:2+min(i,6)}));yield;
   // in the middle of the rug a name is woven: Mohammad Reza
   R.stand(wsp('taleqan-name',max(11,round(H*.15)),'a',.03),0,1,{a:p.b});
   const sp=ol(over(mk(9,4,()=>0),[M.r4,-5,0],[M.r4,5,0]));
   R.scatter(5,{seed:5,gap:3,n:2500,l:[{s:x2(ol(S('.a./aba/.a.'))),sym:1,P:[F(p.b,p.g)]},{s:ol(M.r7),sym:1,P:[F(p.b,p.t2,p.g),F(p.d,p.b,p.a)]},{s:sp,sym:1,P:[F(p.g,p.b,p.a)]}]});R.strew(5,[p.b,p.d,p.g,p.s],{seed:6,gap:3,big:0,t:1.5});
   R.scatter(1,{seed:8,gap:4,n:2500,l:[{s:M.bot,P:[{a:p.a,b:p.b,c:p.d,d:p.a},{a:p.c,b:p.d,c:p.b,d:p.a}]},{s:sp,sym:1,P:[F(p.a,p.b,p.d),F(p.s,p.b,p.d)]},{s:ol(M.paw),sym:1,P:[F(p.b,p.a,p.d)]},{s:ol(M.goat),up:1,P:an([p.b,p.a,p.d])},{s:ol(TURT),sym:1,P:[F(p.s,p.b,p.d)]}]});R.strew(1,[p.b,p.a,p.c,p.d],{seed:3,gap:3,big:0,t:1.5})}
  if(v==3){const c=R.chain(212/R.u),A=c.P*.47,H=FB*.9,q=a=>abs(a-c.near(a)*c.P);
   // broad shields whose shoulders curl outwards like horns
   R.shape((a,b)=>{const x=st(q(a),4)/A,y=st(b,4)/H;return x**2.2+y**2.6<=.93},{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[2,p.b],[1,p.k]],fill:p.d,z:2});yield;
   const hn=ol(x2(S('..aaaa/.aa..a/aa...a/aa..aa/aa..../.aa..../..aa..'.replace('.aa..../','.aa.../'))));c.at.forEach(m=>{for(const x of[1,-1])for(const y of[1,-1])R.put(hn,m+x*A*.86,y*H*.72,F(p.a),x,y)});
   R.shape((a,b)=>st(q(a),4)/A+st(b,4)/H<=.86&&st(q(a),4)<A*.62&&abs(b)<H*.62,{o:[[1,p.k]],i:[[1,p.a],[1,p.k]],fill:p.t2,z:3});
   const r=min(A,H)*.36;R.shape((a,b)=>max(q(a),abs(b),(q(a)+abs(b))/1.4)<=r,{o:[[1,p.k]],i:[[1,p.a],[1,p.k],[1,p.c]],fill:p.a,z:4});const fw=ros(max(7,round(r*.66)));c.at.forEach(m=>R.put(fw,m,0,{a:p.t2,b:p.g,c:p.b,k:p.a}));yield;
   c.at.forEach(m=>{for(const x of[1,-1])for(const y of[1,-1]){R.put(HK,m+x*A*.46,y*(H*.76),F(p.a),x,-y);R.put(HS,m+x*A*.77,y*H*.3,F(p.c),x,y)}});
   R.strew(3,[p.a,p.b,p.c,p.g],{seed:6,gap:3,t:1.5,B:[ol(M.star6)]});R.strew(2,[p.a,p.b,p.g,p.c],{seed:5,gap:3,t:2,big:0});R.strew(1,[p.a,p.b,p.c],{seed:4,gap:3,t:2,B:[ol(M.star6),lz]})}
  yield;R.done(.028);yield}};
/* ------------------------------------------------ 9 Raviz: the cypress that slowly turned into a lozenge */
designs['raviz']={fa:'راویز',en:'Raviz',from:'Raviz',type:'raviz',like:Array(5).fill('https://rugtherock.com/blogs/magazine/raviz-cypress-forest-rugs'),tone:['ivory','ivory','navy','red','ivory'],
 dyes:[{k:'#1B1A26',f:'#701F23',g:'#E6D8BC',t:'#EEE2C9',u:'#D9C9A9',d:'#1F2A4A',a:'#9A2A2E',b:'#4C9AA0',c:'#C9713A',s:'#4F6B52',t2:'#C79A4E',i:'#F3EAD6'},
  {k:'#1B1A26',f:'#74201F',g:'#E6D8BC',t:'#EEE2C9',u:'#D9C9A9',d:'#1F2A4A',a:'#9A2A2E',b:'#4C9AA0',c:'#C9713A',s:'#2F5E58',t2:'#C79A4E',i:'#F3EAD6'},
  {k:'#16182A',f:'#1F2A4A',g:'#E6D8BC',t:'#EEE2C9',u:'#D9C9A9',d:'#1F2A4A',a:'#9A2A2E',b:'#4C9AA0',c:'#C9713A',s:'#3E6A5C',t2:'#C79A4E',i:'#F3EAD6'},
  {k:'#1B1A26',f:'#6B1D26',g:'#E6D8BC',t:'#EEE2C9',u:'#D9C9A9',d:'#1F2A4A',a:'#9A2A2E',b:'#4C9AA0',c:'#C9713A',s:'#3E6A5C',t2:'#C79A4E',i:'#F3EAD6'},
  {k:'#1A1620',f:'#6A1C28',g:'#E4D7BE',t:'#EDE2CB',u:'#D6C7A8',d:'#262A4E',a:'#9A2436',b:'#4C7F80',c:'#C4702E',s:'#33553F',t2:'#C6923A',i:'#F1E8D4'}],
 draw:function*(g,w,h,p,o){if(o.v==4){yield*rav4(g,w,h,p,o);return}const v=o.v,flat=v==1||v==3,R=loom(g,w,h,p,o,v==1||v==3?1:1.33,flat),big=R.HB*R.u>200;R.paint(()=>p.g);
  // apple flowers, large and small, with botehs between
  const ap=ol(S('.....a/...aaa/.aaaba/aaabba/aabbcc/aabbck/aabbcc/aaabba/.aaaba/s..aaa/ss...s/.sssss/..ss.s','h')),apS=ol(M.apple),tas=mk(8,8,(x,y)=>{const m=max(abs(x),abs(y)),e=hypot(x,y);return m>7?'a':m>6?'k':e<1.6?'c':e<2.6?'k':e<5.2+.8*cos(4*atan2(y,x))?'b':'d'}),fish=ol(S('...aa...../..aaaaa.../.aabbbaaa./aabbkbbbaaa/.aabbbaaa./..aaaaa.../...aa.....')),
   mod2=(c1,c2,w0=7,q=10)=>({w:w0,g:c1,f:(s,t)=>{const x=abs(s-round(s/q)*q),y=t;return y>=w0-1?c2:x<=(y<2?0:y<4?1.6:3.2)&&y>0||x<=3.2&&y==2?c2:c1}});
  const red=(g2)=>[ln(p.k),mod2(p.a,p.i),ln(p.k),{w:23,g:p.a,p:19,f:vine(p.s,p.k,23,.5),sp:[[ap,F(p.i,p.b,p.c,p.t2)],[M.bot,{a:p.i,b:p.d,c:p.t2,d:p.a}],[apS,F(p.t2,p.i,p.d,p.i)],[M.bot,{a:p.t2,b:p.b,c:p.i,d:p.a}]],co:[ol(M.r8),F(p.i,p.b,p.c)]},ln(p.k),...g2,ln(p.k)];
  R.frame(v==2?[ln(p.k),mod2(p.a,p.i),ln(p.k),{w:23,g:p.d,p:21,sp:[[tas,F(p.i,p.a,p.t2)].map((x,i)=>i?{...x,d:p.b}:x),[fish,F(p.a,p.i)],[ol(M.r6),F(p.t2,p.i,p.a)],[fish,F(p.a,p.i)]],co:[tas,{a:p.i,b:p.a,c:p.t2,d:p.b}]},ln(p.k),dots(p.i,[p.a,p.d,p.b],6,7),ln(p.k),{...sqs(p.b,[p.i,p.t2],5,6)},ln(p.k),mod2(p.d,p.t2),ln(p.k)]:
   red(v==0?[sqs(p.i,[p.d,p.a,p.b],7,7),ln(p.k),ln(p.a,3)]:v==1?[dots(p.i,[p.a,p.b,p.d,p.t2],7,8),ln(p.k),ln(p.t2)]:[dots(p.i,[p.a,p.d],5,6),ln(p.k),mod2(p.a,p.t2)]));yield;
  const{FA,FB,E}=R,an=L=>L.map(c=>({a:c,b:c==p.b?p.d:p.i,c:c==p.a?p.t2:p.a,d:p.t2,e:c==p.t2?p.k:p.i}));
  // one cell of a tray: a lozenge that holds an apple flower or a bird
  const tray=(q,lim,z,birds)=>{const s=26;R.shape(lim,{only:[1],o:[[1,p.k]],i:[[1,p.k],[2,p.i],[1,p.k]],fill:(a,b)=>{const[x,y]=q(a,b),U=mod(x+y+500*s,s)/s,V=mod(x-y+500*s,s)/s;return U<.06||V<.06?p.k:U<.13||V<.13?p.t2:p.a},z});return s};
  if(v==0||v==2){// along the carpet, with a tray at each end
   const TA=big?42:34,TB=FB*.62,step=8,inT=(a,b)=>{const y=FA-abs(a);return y>=0&&st(y,step)/TA+st(b,step*1.4)/TB<=1};
   const s=tray((a,b)=>[abs(a)-FA+13,b],inT,6);for(let j=0;j<5;j++)for(let i=-12;i<=12;i++){const y=13+j*13,b=i*13;if(mod(i+j,2)||y>FA)continue;let ok=1;for(const[e,f]of[[7,0],[-7,0],[0,7],[0,-7]])if(!inT(FA-y+e*.9,b+f))ok=0;if(ok&&FA>y)for(const x of[1,-1])R.put(ol(M.r4),x*(FA-y),b,[F(p.i,p.b,p.d),F(p.t2,p.i,p.d),F(p.b,p.i,p.c)][mod(i+j*2,3)])}yield;
   if(v==0){const n=big?2:max(1,round(2*(FA-TA)/(200/R.u)))|1,P=2*(FA-TA-3)/n,ct=Array.from({length:n},(_,i)=>(i-(n-1)/2)*P),nr=a=>ct.reduce((m,c)=>abs(a-c)<abs(a-m)?c:m,ct[0]),A=P*.49,H=FB*(big?.62:.66);
    // the tree is still guessed from its pointed tip and heavy foot
    const cy=(a,b)=>{const m=nr(a),x=(a-m)*(m<0?-1:1),e=x>0?x/A:-x/(A*.86);return st(abs(e)*A,3)/A+st(b,3)/H<=.97+(x>0?-.08*sin(PI*min(1,e)):.05*sin(PI*min(1,e)))};
    R.shape(cy,{o:[[1,p.k]],i:[[1,p.k],[2,p.t2],[1,p.k],[2,p.i],[1,p.k]],fill:p.d,z:2});yield;
    const f4=S('..aa.aa../.aaa.aaa./aaaabaaaa/aaabbbaaa/..bbcbb../aaabbbaaa/aaaabaaaa/.aaa.aaa./..aa.aa..'),q=14,C=[F(p.i,p.a,p.t2),F(p.t2,p.a,p.i),F(p.b,p.i,p.a),F(p.i,p.b,p.a)];ct.forEach(m=>{for(let j=-ceil(H/q);j<=H/q;j++)for(let i=-ceil(A/q);i<=A/q;i++){const x=m+i*q+(mod(j,2)?q/2:0),y=j*q;if(R.free(round(x),round(y),4,4,2,1)&&abs(x-m)<A)R.put(f4,x,y,C[mod(abs(j)+(mod(j,2)?0:2),4)])}});yield}
   else{// two natural cypresses joined foot to foot
    const L=min(FA-TA-6,E*(big?.8:.86)),H=FB*(big?.44:.56),wd=t=>H*sin(PI*(.04+.96*min(1,max(0,t)))**.66)**1.15;
    R.shape((a,b)=>{const t=abs(a)/L;return t<=1&&t>.045&&abs(b)<=wd(t)-mod(st(a,1),9)*.35},{o:[[1,p.k]],i:[[2,p.k],[2,p.t2],[1,p.k]],fill:p.s,z:2});R.shape((a,b)=>abs(a)<=L*.06&&abs(b)<=4+4*abs(a)/L/.06,{o:[[1,p.k]],i:[[1,p.k]],fill:p.t2,z:3});
    R.shape((a,b)=>{const t=(abs(a)/L-.12)/.7;return t>=0&&t<=1&&abs(b)<=H*.56*sin(PI*(.04+.96*t)**.66)**1.15},{o:[[1,p.k]],i:[[1,p.i],[1,p.k]],fill:p.d,z:4});yield;
    // rows of leaves in the outer crown, flowers in the heart
    for(let a=L*.1,i=0;a<L*.95;a+=11,i++){const w0=wd(a/L);for(let b=mod(i,2)*7;b<w0-6;b+=14)if(R.free(R.sa*round(a),R.sb*round(b),5,3,2,1))R.put4(M.leaf,a,b,F([p.b,T(p.s,.12),p.t2][i%3],p.i))}
    R.scatter(4,{seed:3,gap:2,n:2500,l:[{s:M.r6,sym:1,P:[F(p.i,p.a,p.t2),F(p.t2,p.i,p.a)]},{s:M.four,sym:1,P:[F(p.b,p.i,p.a),F(p.a,p.i,p.t2)]}]});R.scatter(4,{seed:4,gap:1,n:1500,l:[{s:M.dot,sym:1,P:[F(p.i,p.a),F(p.t2,p.a)]}]})}yield;
   const pk={s:ol(M.peacock),up:1,P:[{a:p.d,b:p.i,c:p.b,d:p.t2,e:p.i},{a:p.a,b:p.t2,c:p.d,d:p.c,e:p.i},{a:p.c,b:p.i,c:p.b,d:p.a,e:p.k}]};R.scatter(1,{seed:v?3:5,gap:3,n:900,l:[pk]});R.scatter(1,{seed:7,gap:3,turn:1,n:2500,l:[M.lion,M.ibex,M.deer,M.goat].map(s=>({s:ol(s),up:1,P:an([p.a,p.d,p.b,p.c])}))});R.scatter(1,{seed:8,gap:3,n:2500,l:[{s:ol(M.bird),up:1,P:an([p.a,p.b,p.d,p.c])}]});
   // small crosses, chalipa, strewn over the cream ground against the evil eye
   const put0=R.put,X9=S('...aaa.../....a..../....a..../a..aaa..a/aaaabaaaa','v'),X11=S('....aaa..../....aaa..../.....b...../.....a...../aa..aaa..aa/aabaacaabaa','v'),CH=[];if(!v)R.put=(s,a,b,P,x=1,y=1,...q)=>{if(s==M.r5||s==M.star||s==M.r4)CH.push([s,a,b,P,x,y]);put0(s,a,b,P,x,y,...q)};
   R.strew(1,[p.a,p.d,p.b,p.c],{seed:9,gap:3,big:0,t:1.3});R.put=put0;for(const[s,a,b,P,x,y]of CH){R.put({...s,d:s.d.map(c=>c?'z':0)},a,b,{z:p.g},x,y);R.put(s==M.r5?X11:X9,a,b,P,x,y)}}
  if(v==1){R.m2=1;const n=max(1,round(2*FA/(big?200:196)))|1,P=2*FA/n,ct=Array.from({length:n},(_,i)=>round((i-(n-1)/2)*P)),q=a=>{const i=max(0,min(n-1,floor((a+FA)/P)));return a-ct[i]},TH=big?60:50,TW=P*.36;
   const inT=(a,b)=>st(FB-b,8)/TH+st(q(a),9)/TW<=1,s=tray((a,b)=>[q(a),FB-b-13],inT,6);
   for(const c of ct)for(let j=0;j<5;j++)for(let i=-6;i<=6;i++){if(mod(i+j,2))continue;const x=i*13,y=FB-13-j*13;let ok=1;for(const[e,f]of[[8,0],[-8,0],[0,-8]])if(!inT(c+x+e,y+f))ok=0;if(ok)R.put(ol(M.r4),c+x,y,[F(p.i,p.b,p.d),F(p.t2,p.i,p.d),F(p.b,p.i,p.c)][mod(i+j*2,3)])}yield;
   // the natural cypress, from foot to top
   const yb=FB-TH+2,yt=-FB+(big?36:32),H=(yb-yt)/2,W=round(min(P*.17,H*.36)),cw=(t)=>W*sin(PI*min(1,.06+.94*t)**1.75)**.9;
   const tr=shp(W+1,round(H),(x,y)=>{const t=(y+H)/(2*H);return t<.955?abs(x)<=cw(t)+.6-mod(y+900,7)*.3:abs(x)<=3},[[1,'k'],[2,'b'],[1,'k']],(x,y)=>{const t=(y+H)/(2*H),r=abs(x)/max(1,cw(t));if(abs(x)<1.5)return'd';const m=mod(y+abs(x)*.9+900,12);return m<1.4?'d':m<3?'b':r>.55&&m>7&&m<9?'c':'a'});
   for(const c of ct){R.put(tr,c,(yb+yt)/2,{k:p.k,a:p.s,b:T(p.s,.13),d:T(p.s,-.12),c:p.t2});for(let y=yt+H*.55,i=0;y<yb-H*.18;y+=19,i++){const w0=cw((y-yt)/(2*H));R.put(ol(M.r6),c,y,[F(p.i,p.a,p.t2),F(p.t2,p.a,p.i),F(p.c,p.i,p.a)][i%3]);if(w0>19)for(const s of[1,-1])R.put(ol(M.r4),c+s*w0*.52,y+9,[F(p.a,p.i,p.t2),F(p.i,p.b,p.a)][i%2])}
    R.put(ol(x2(M.eagle)),c+1,yt-6,{a:p.a,b:p.t2,c:p.i,e:p.i},c<0?-1:1,1);
    // lions guard the tray, pairs of peacocks and goats look at the tree
    for(const s of[1,-1]){const pu=(S0,x,y,P0)=>R.put(ol(S0),c+s*x*P,y,P0,-s,1);pu(x2(M.lion),.345,FB-17,{a:p.t2,b:p.d,e:p.i});pu(x2(M.peacock),.36,FB*.42,{a:p.d,b:p.i,c:p.b,d:p.c,e:p.i});pu(x2(M.ibex),.35,FB*.42-51,{a:p.b,b:p.i,c:p.d,e:p.k});pu(x2(M.bird),.24,-FB*.36-6,{a:p.a,b:p.t2,c:p.d,e:p.i});pu(x2(M.peacock),.34,-FB*(big?.52:.62),{a:p.a,b:p.i,c:p.t2,d:p.d,e:p.i});if(big)pu(x2(M.goat),.4,-FB*.2,{a:p.d,b:p.i,e:p.i})}yield}
   R.scatter(1,{seed:4,gap:3,n:2500,l:[{s:ol(M.tulip),P:[F(p.a,p.t2,p.d,p.s),F(p.b,p.i,p.d,p.s)]},{s:ol(M.bird),up:1,P:an([p.c,p.d,p.b])}]});R.scatter(1,{seed:5,gap:3,n:2500,l:[{s:M.r4,sym:1,P:[F(p.a,p.t2,p.d),F(p.b,p.d,p.a),F(p.c,p.a,p.d)]},{s:M.dia,sym:1,P:[F(p.d,p.t2,p.a),F(p.a,p.i,p.d)]}]})}
  if(v==3){let n=max(1,round(2*FA/(440/R.u)));if(!(n%2))n++;const P=2*FA/n,ct=Array.from({length:n},(_,i)=>round((i-(n-1)/2)*P)),q=a=>{const i=max(0,min(n-1,floor((a+FA)/P)));return a-ct[i]},TH=big?52:40,TW=P*.19;
   // crenellated trays at foot and top, white and orange birds in their cells
   const inT=(a,b)=>{const y=FB-abs(b),x=abs(q(a));return y>=0&&st(x,14)/TW+st(y,13)/TH<=1&&!(mod(x+7,14)<5&&st(x,14)/TW+st(y+5,13)/TH>1)};
   R.shape(inT,{only:[1],o:[[1,p.k]],i:[[1,p.k],[2,p.i],[1,p.k]],fill:(a,b)=>{const y=FB-abs(b),x=abs(q(a));return mod(y,16)<1||mod(x+10+(mod(floor(y/16),2)?10:0),20)<1?p.t2:p.a},z:6});
   for(const c of ct)for(const s of[1,-1])for(let j=0;j<4;j++)for(let i=-6;i<=6;i++){const x=(i+(mod(j,2)?.5:0))*20,y=s*(FB-8.5-j*16);if(inT(c+abs(x)+8,s*(abs(y)-6))&&inT(c+x,s*(abs(y)-8)))R.put(M.bird,c+x,y,mod(i+j,2)?{a:p.i,b:p.t2,c:p.i,e:p.k}:{a:p.c,b:p.i,c:p.i,e:p.k},x>0?-1:1)}yield;
   // the lozenge and its spindle star
   const A=P*.21,H=FB*.56,dl=k=>(a,b)=>st(q(a),3)/A+st(b,3)/H<=k;R.shape(dl(1),{o:[[1,p.k],[2,p.t2],[1,p.k]],i:[[1,p.k],[3,p.i],[1,p.k],[4,p.a],[1,p.k]],fill:p.d,z:2});R.shape(dl(.56),{o:[[1,p.k]],i:[[1,p.t2],[1,p.k]],fill:p.b,z:3});const S0=star8(round(min(A,H)*.27),[[.18,'c'],[.28,'k'],[.5,'b'],[.6,'k'],[.86,'a'],[1,'k']]);ct.forEach(c=>R.put(S0,c,0,F(p.i,p.a,p.t2)));R.strew(2,[p.i,p.t2,p.b,p.c],{seed:4,gap:3,big:0,t:3});R.scatter(3,{m2:1,seed:4,gap:2,n:2500,l:[{s:M.dia,P:[F(p.i,p.a,p.d)]}]});yield;
   // four long cypresses, four peacocks in each
   const ch=round(FB*.45),cw=round(min(P*.075,ch*.34)),cs=shp(cw,ch,(x,y)=>{const t=(y+ch)/(2*ch);return t<.94?abs(x)<=cw*sin(PI*min(1,.05+.95*t)**1.5)**.75-mod(y+900,6)*.25:abs(x)<=2},[[1,'k'],[2,'b'],[1,'k']],'a'),pc=big&&cw>17?M.peacock:M.bird;
   for(const c of ct)for(const x of[1,-1])for(const y of[1,-1]){const X=c+x*P*.39,Y=y*FB*.49;R.put(cs,X,Y,{k:p.k,a:y*x>0?p.s:p.d,b:p.t2});for(let i=0;i<4;i++)R.put(cw>17?pc:M.bird,X,Y+ch*(-.42+i*.34),i%2?{a:p.i,b:p.a,c:p.b,d:p.t2,e:p.k}:{a:p.c,b:p.i,c:p.t2,d:p.i,e:p.k},-x*(i%2?1:-1))}
   for(const c of ct)for(const x of[1,-1])for(const y of[1,-1])R.put(ol(x2(M.deer)),c+x*(P*.255),y>0?FB-21:-FB+21,{a:y>0?p.a:p.d,b:p.i,e:p.i},-x);const FR=ravFree(R,ct,round(P*.34));yield;
   R.scatter(1,{m2:1,seed:4,gap:4,turn:1,n:2500,l:[{s:ol(M.goat),up:1,P:an([p.a,p.b,p.d])},{s:ol(M.peacock),up:1,P:[{a:p.d,b:p.i,c:p.b,d:p.c,e:p.i},{a:p.a,b:p.i,c:p.t2,d:p.d,e:p.i}]},{s:ol(M.bird),up:1,P:an([p.c,p.a,p.b])}]});const BE=R.C.slice();R.scatter(1,{m2:1,seed:6,gap:3,n:3000,l:[{s:M.r5,P:[F(p.a,p.t2,p.d),F(p.b,p.d,p.a)]},{s:M.tulip,P:[F(p.a,p.t2,p.d,p.s),F(p.c,p.i,p.a,p.s)]},{s:M.star,P:[F(p.d,p.t2,p.a)]}]});R.scatter(1,{m2:1,seed:7,gap:2,n:2500,l:[{s:M.dia,P:[F(p.c,p.a,p.d),F(p.d,p.b,p.a)]}]});yield;ravLay(R,FR,TW*.72,p,BE)}
  yield;R.done(.015);yield}};
/* ------------------------------------------------ 10 Herki: long shaggy runners */
designs['herki']={fa:'هرکی',en:'Herki',from:'Herki',type:'herki',like:['https://www.nomada.biz/en/producto/vintage-kurdish-herki-rug-from-irak-393x89-cms/','https://www.nomada.biz/en/producto/vintage-herki-kurdish-runner-from-iraq-294x81-cms/','https://www.tribalcollectionscarpets.com/product-page/herki-kurdish-hall-rug-1','https://storiedrugs.com/blogs/news/iraqi-rugs-guide','https://kureansiklopedi.com/tr/detay/hakkari-kilimi-ebc04'],tone:['red','rose','orange','ivory','navy'],
 dyes:[{k:'#241E1C',f:'#661C1D',g:'#7E2424',t:'#8B302E',u:'#6D1D1E',d:'#22294A',a:'#C8682E',b:'#E6DCC4',c:'#CDA74A',s:'#5B7347',t2:'#8C877D',i:'#EFE6D2'},
  {k:'#241E1C',f:'#5E3F5A',g:'#C98A8A',t:'#D39A98',u:'#B87A7E',d:'#8E6F86',a:'#C8682E',b:'#CDA74A',c:'#E6DCC4',s:'#7F8C6A',t2:'#9A938A',i:'#EFE6D2'},
  {k:'#1E1A1C',f:'#7C2020',g:'#A62C2C',t:'#B43A37',u:'#8F2323',d:'#26345E',a:'#D8742C',b:'#DDB03C',c:'#3F7A4C',s:'#3F7A4C',t2:'#C98A8A',i:'#EFE4CB'},
  {k:'#221D1E',f:'#5E1B1E',g:'#E8DEC8',t:'#F0E7D4',u:'#DACEB4',d:'#2E2C2E',a:'#A62C2C',b:'#2B4478',c:'#C8682E',s:'#5B7347',t2:'#C98A8A',i:'#F1E8D6'},
  {k:'#17131A',f:'#22294A',g:'#7A2028',t:'#88303A',u:'#661820',d:'#22294A',a:'#C2502E',b:'#E6DCC4',c:'#CDA74A',s:'#3F6450',t2:'#8C877D',i:'#E6DCC4'}],
 draw:function*(g,w,h,p,o){if(o.v==4){yield*her4(g,w,h,p,o);return}const v=o.v,R=loom(g,w,h,p,o,1.6),big=R.HB>110;R.paint(()=>p.g);const lz=ol(loz(6,[[.3,'c'],[.6,'b'],[1,'a']]));
  // the flatwoven stripes at both ends
  const ends=(L)=>{const W=L.reduce((s,l)=>s+l[0],0);R.each((a,b,i)=>{let d=R.HA-abs(a);if(d<0||d>=W)return;for(const[n,c]of L){if(d<n){R.C[i]=ci(typeof c=='function'?c(b,d):c);R.Z[i]=9;return}d-=n}})};
  if(v==0){R.frame([ln(p.k,2),{w:13,g:p.d,p:16,sp:[[M.r4,F(p.a,p.b,p.c)],[M.r4,F(p.b,p.a,p.g)],[M.r4,F(p.s,p.b,p.c)]],co:[M.star,F(p.b,p.a,p.c)]},ln(p.k),ln(p.a,2),{w:11,g:p.k,p:14,sp:[[M.star,F(p.b,p.g,p.c)],[M.dia,F(p.a,p.b,p.g)]],co:[M.star,F(p.a,p.b,p.g)]},ln(p.a),ln(p.k)]);yield;
   const{FA,FB}=R,r=round(big?15:12),fl=ol(mk(r,r,(x,y)=>{const t=atan2(y,x),d=hypot(x,y),e=abs(cos(4*t)),k=mod(round(t/(TAU/8)),2);return d<r*.17?'c':d<r*.3?'k':d>r*(.74+.27*e**.6)?0:e<.24&&d>r*.36?'k':d>r*.5&&d<r*.72&&e>.75?'b':k?'e':'a'})),pl=ol(S('......a/.....ab/.....ab/......a/a.....s/ss....s/.sss..s/...ss.s/a...sss/ss....s/.sss..s/...ssss/.....ss/......s/......s/....sss','h')),plb=big?x2(pl,1):pl;
   const rows=max(1,round(FB/(big?46:44))),PB=2*FB/(rows*2),n=max(2,round(2*FA/(big?40:42)))|1,PA=2*FA/n,C=[[p.a,'#DB8646',p.g],[p.b,'#D2C4A4',p.a],[p.s,'#7C9462',p.b],[p.t2,'#A7A197',p.d]];
   for(let i=-(n-1)/2;i<=(n-1)/2;i++){const c=C[mod(i+1,4)];for(let j=0;j<rows;j++)for(const y of[1,-1]){const b=y*(j+.5)*PB,odd=mod(i+j,2);odd?R.stand(pl,i*PA,b,F(C[mod(i+j+2,4)][0],p.b,p.c,p.s)):R.put(fl,i*PA,b,{a:c[0],e:c[1],b:c[2],c:p.c,k:p.k})}if(i%5==0)yield}
   for(let i=-(n-1)/2;i<(n-1)/2;i++)for(let j=-rows;j<=rows;j++){const b=j*PB;if(abs(b)>FB-8)continue;R.put(mod(i,2)?lz:ol(M.star),(i+.5)*PA,b,[F(p.b,p.d,p.a),F(p.a,p.b,p.d),F(p.s,p.b,p.a)][mod(i+2*j,3)])}
   R.scatter(1,{seed:4,gap:3,n:3000,l:[{s:M.dia,sym:1,P:[F(p.a,p.d,p.b),F(p.t2,p.d,p.b)]},{s:M.dot,sym:1,P:[F(p.s,p.b),F(p.c,p.k)]}]})}
  if(v==1){R.frame([ln(p.k,3),bars([p.k,p.d],4,3),ln(p.k,2)]);const{FA,FB}=R;yield;
   // the ground drifts in level streaks from grey to dusty pink and mauve
   const r=rng(23),N=ceil(2*FA/7)+4,q=Array.from({length:N},()=>r()),G=['#9A938A','#B58F8C','#C98A8A','#B07C88','#8E6F86','#A98C92'],me=a=>{const t=(a+FA)/7,i=floor(t),b=2.5+2.4*sin(a*.028)+(q[max(0,i)]-.5)*1.5;return b};
   R.each((a,b,i)=>{if(R.Z[i]!=1)return;const off=round(3*sin(b*.05+a*.01)),m=me(a+off),j=max(0,min(4,floor(m))),f=m-j;R.C[i]=ci(T(((abs(b)+abs(a)*3)%7)/7<f?G[j+1]:G[j],mod(a+off,3)==0?-.012:0))});
   ends([[4,p.k],[3,p.a],[2,p.c],[3,p.k],[3,p.b],[2,p.k],[4,(b)=>mod(b,8)<4?p.c:p.a],[2,p.k],[3,p.d],[2,p.k]]);yield;
   R.FA-=24;const c=R.chain(big?R.FA/2.5:158/R.u),J=[0,3,-4,2,-2,4,-3],W=[1,.92,1.14,.95,1,.9,1.05];
   c.at.forEach((m0,i)=>{const m=m0+J[mod(i*3,7)],k=W[mod(i*2+1,7)],A=min(c.P*.2,26)*k,H=FB*.6*k,C=[[p.a,p.b,p.c],[p.b,p.a,p.c],['#D9B7A6',p.a,p.b],[p.a,p.c,p.s],[p.b,'#B9C0A2',p.a]][mod(i,5)],kd=mod(i,3),sh=(j,d)=>j+d;
    // low broad bars with stepped or hooked ends
    const ins=t=>(a,b)=>{const x=abs(a-m),y=abs(b+(kd-1)*3);return kd==1?x<=A*t&&y<=H*t&&!(y>H*t*.72&&x<A*t*.34):st(x,3)/(A*t)*.55+max(0,st(y,4)-H*t*.55)/(H*t*.5)*.75<=.6&&y<=H*t};
    R.shape(ins(1),{o:[[3,p.k]],i:[[3,C[0]],[2,p.k]],fill:C[1],z:2});R.shape(ins(.52),{o:[[1,p.k]],i:[[2,C[2]],[1,p.k]],fill:C[0],z:3});R.put(M.star,m,-(kd-1)*3,F(p.k,C[2],C[0]));
    for(const x of[1,-1])for(const y of[1,-1]){R.put(ol(HK,'#'),m+x*(A*.45),y*(H+8)-(kd-1)*3,F(C[0]),x,y,1);R.put(lz,m,y*H*.72-(kd-1)*3,F(C[2],p.k,C[0]))}});yield;
   R.scatter(1,{one:1,seed:12,gap:9,n:900,l:[{s:S('aa...aa/.aaaaa./aa...aa'.replace('.aaaaa.','aabbbaa')),P:[F(p.k,p.b),F(p.c,p.k),F(p.a,p.c)]},{s:M.dia,P:[F(p.k,p.c,p.a),F(p.b,p.k,p.c)]},{s:lz,P:[F(p.k,p.b,p.a),F(p.a,p.c,p.k)]}]});R.done(.05);yield;return}
  if(v==2){R.frame([ln(p.k,2),zig(p.d,p.b,p.k,8,12,p.a),ln(p.k),{w:13,g:p.c,p:15,sp:[[ol(M.star),F(p.i,p.g,p.b)],[lz,F(p.a,p.d,p.b)]],co:[ol(M.star),F(p.b,p.g,p.i)]},ln(p.k),teeth(p.b,p.g,4,8),ln(p.k)]);yield;
   const{FA,FB}=R,c=R.chain((big?200:206)/R.u),A=c.P*.475,H=FB*.88,qx=a=>a-c.near(a)*c.P,fig=(k,n)=>(a,b)=>{const m=c.near(a);if(mod(m+3,3)!=n)return 0;const x=st(qx(a),4)/A/k,y=st(b,4)/H/k;return n==0?max(y,x*.72+y*.36)<=.96&&x<=1.02:n==1?x+y<=1.02:max(x,y,(x+y)/1.38)<=.97};
   const C=[[p.a,p.d,p.b,p.c],[p.b,p.c,p.i,p.g],[p.d,p.a,p.i,p.b]];
   for(let n=0;n<3;n++){const[c0,c1,c2,c3]=C[n];R.shape(fig(1,n),{o:[[2,p.k]],i:[[2,p.i],[1,p.k]],fill:c0,z:2});R.shape(fig(.77,n),{o:[[1,p.k]],i:[[2,c2],[1,p.k]],fill:c1,z:3});R.shape(fig(.54,n),{o:[[1,p.k]],i:[[2,p.i],[1,p.k]],fill:c3,z:4});R.shape(fig(.3,n),{o:[[1,p.k]],i:[[1,p.k]],fill:c0,z:5});yield}
   const ss=ol(star8(max(6,round(min(A,H)*.14)),[[.3,'c'],[.6,'b'],[1,'a']]));c.at.forEach(m=>{R.put(ss,m,0,F(p.i,p.g,p.b));hooks(R,m,A*.66,H*.66,4,HK,F(p.i),-6)});
   R.one=1; // the figures differ, so nothing here can be mirrored
   for(const z of[2,3,4])R.strew(z,z==3?[p.i,p.b,p.a]:[p.i,p.d,p.b],{seed:z+2,gap:3,t:1.5,B:[ol(M.star6),lz]});R.scatter(1,{one:1,seed:6,gap:3,n:3000,l:[{s:ol(M.star6),P:[F(p.b,p.d,p.i),F(p.c,p.i,p.b),F(p.d,p.i,p.a)]},{s:lz,P:[F(p.i,p.d,p.a),F(p.a,p.i,p.d)]},{s:HS,P:[F(p.b),F(p.i)]},{s:ol(M.bfly),P:[F(p.t2,p.d,p.b)]}]});R.strew(1,[p.b,p.i,p.c,p.t2],{seed:7,gap:3,big:0,t:1.3})}
  if(v==3){R.frame([ln(p.k,2),{w:15,g:p.a,p:18,sp:[[ol(M.r5),F(p.i,p.b,p.c)],[ol(loz(6,[[.3,'c'],[.6,'b'],[1,'a']])),F(p.b,p.i,p.c)]],co:[ol(M.star),F(p.i,p.b,p.c)]},ln(p.k),bars([p.b,p.i,p.c,p.i],4,3),ln(p.k)]);yield;
   const{FA,FB}=R,c=R.chain((big?200:206)/R.u),A=c.P*.37,H=FB*(big?.62:.6),qx=a=>a-c.near(a)*c.P,hx=k=>(a,b)=>{const x=st(qx(a),4)/A/k,y=st(b,4)/H/k;return max(y,x*.8+y*.42)<=1},red=(a)=>mod(c.near(a),2)==0;
   R.line([[-FA+4,0],[FA-4,0]],p.k,3);
   R.shape(hx(1),{o:[[2,p.k]],i:[[3,a=>red(a)?p.t2:p.c],[1,p.k]],fill:a=>red(a)?p.a:p.b,z:2});R.shape(hx(.62),{o:[[1,p.k]],i:[[2,p.i],[1,p.k]],fill:a=>red(a)?p.b:p.a,z:3});yield;
   // bent arms that turn like a latch, all round the edge
   c.at.forEach((m,i)=>{const P=red(m)?[F(p.a),F(p.b)]:[F(p.b),F(p.a)];for(const x of[1,-1])for(const y of[1,-1]){const nb=max(2,round(H/15));for(let j=0;j<nb;j++){const b=(j+.5)*H/nb*.96;let a=(1-b/H*.42)/.8*A;if(c.at[i+x]!=null&&a+12>c.P/2)continue;R.put(HK,m+x*(a+5),y*b,P[j%2],x,y)}const na=max(1,round(A*.6/15));for(let j=0;j<na;j++)R.put(HK,m+x*(j+.5)*15,y*(H+5),P[j%2],x,y,1)}
    R.put(ol(star8(max(8,round(min(A,H)*.34)),L4)),m,0,F(p.i,p.c,p.a));for(const x of[1,-1])for(const y of[1,-1]){R.put(ol(M.star),m+x*A*.3,y*H*.8,F(p.i,p.c,p.b))}});yield;
   R.strew(2,[p.i,p.c,p.t2],{seed:3,gap:3,big:0,t:2});R.strew(3,[p.i,p.t2,p.c],{seed:5,gap:2,big:0,t:2});
   R.scatter(1,{seed:6,gap:4,n:2500,turn:1,l:[{s:ol(M.bird),up:1,P:[{a:p.a,b:p.c,c:p.k,e:p.i},{a:p.b,b:p.t2,c:p.k,e:p.i}]},{s:ol(M.r7),sym:1,P:[F(p.a,p.c,p.i),F(p.b,p.t2,p.i)]},{s:ol(M.tulip),up:1,P:[F(p.a,p.t2,p.c,p.s)]},{s:S('..aaa../..a.a../aaaaaaa/.abbba./.abbba./.aaaaa./..aaa..'),up:1,P:[F(p.c,p.b),F(p.b,p.c)]},{s:ol(M.goat),up:1,P:[{a:p.d,b:p.c,e:p.i}]}]});R.strew(1,[p.a,p.b,p.c,p.t2],{seed:8,gap:3,big:0,t:1.2})}
  yield;R.done(.045);yield}};
/* ================================================ the fifth carpets, each from the photograph of the real one */
/* Kelardasht: two stepped medallions with ivory rays on a dotted red ground */
function*kel4(g,w,h,p,o){const R=loom(g,w,h,p,o,1.25),big=R.HB>140;R.paint(()=>p.g);
 const blk=ol(S('.aa.aa./aaaaaaa/aabbbaa/.abcba./aabbbaa/aaaaaaa/.aa.aa.')),oc=ol(okt(6,[[.2,'c'],[.38,'k'],[1,'a']])),sr=ol(star8(7,[[.2,'c'],[.38,'k'],[1,'a']])),lf=S('aa....aa/.aa..aa./a.aaaa.a/aa.aa.aa/.aaaaaa./..aaaa../.aaaaaa./aa.aa.aa/a.aaaa.a/.aa..aa./aa....aa');
 R.frame([ln(p.k),{w:5,g:p.a,f:(s,t)=>{const x=mod(s,6);return t==4||(t==3&&x<4)||(t==2&&x>1&&x<4)||(t==1&&x>1&&x<6)?p.d:0}},ln(p.k),ln(p.g,2),ln(p.c,2),{w:19,g:p.d,p:19,sp:[[oc,F(p.b,p.b,p.i)],[lf,F(p.c)],[sr,F(p.b,p.b,p.i)],[lf,F(p.c)]],co:[sr,F(p.b,p.b,p.i)]},ln(p.c,2),ln(p.g,2),ln(p.k),{w:13,g:p.a,p:14,f:(s,t,P)=>abs(mod(s,P)-P/2)<1?p.d:0,sp:[[blk,F(p.g,p.b,p.k)],[blk,F(p.d,p.a,p.g)],[blk,F(p.b,p.g,p.k)],[blk,F(p.c,p.g,p.a)]],co:[blk,F(p.c,p.g,p.a)]},ln(p.k),ln(p.g,2),{w:11,g:p.g,f:(s,t)=>{const u=mod(s+t,57),i=floor(u/19),q=u-i*19;return q<11?(q<1||q>=10?p.k:t<1||t>9?p.k:[p.c,p.b,p.d][i]):(abs(q-15)+abs(t-3.5)<2.2||abs(q-15)+abs(t-7.5)<2.2)?p.k:0}},ln(p.k),{w:4,g:p.g,f:(s,t)=>{const e=tri(s,6)*3;return abs(t-e)<.7?p.a:t<e?p.k:0}}]);yield;
 const{FA,FB,E}=R;
 // the ground: rows of small eyes
 R.paint((a,b,z)=>{if(z!=1)return 0;const j=round(b/6),x=mod(a+(mod(j,2)?4:0)+3,7)-3,y=b-j*6,m=abs(x)+abs(y);return m==0?p.i:m==1?p.b:m==2&&abs(x)==1?p.u:0});yield;
 const c0=round(min(FA,E*1.15)*.5),A=round(c0*.86),H=round(min(FB*.86,A*1.02)),L=[[.27,1],[.6,.62],[1,.25]],q=a=>abs(abs(a)-c0),ins=(a,b)=>L.some(([x,y])=>q(a)<=x*A&&abs(b)<=y*H);
 // the rays that stand on every edge and lean away from the middle
 {const n=big?13:10,ray=(x,y,dx,dy)=>{for(const m of[-c0,c0])for(const s of[1,-1])for(const t of[1,-1]){R.line([[m+s*x,t*y],[m+s*(x+dx*n),t*(y+dy*n)]],p.d,3,0);R.line([[m+s*x,t*y],[m+s*(x+dx*(n-1)),t*(y+dy*(n-1))]],p.a,big?2:1)}};
  let x0=0;for(let i=0;i<3;i++){const y=L[i][1]*H,x1=L[i][0]*A;for(let x=x0+(i?n*.55:4);x<=x1;x+=6)if(i<2||1)ray(x,y,.75,.75);x0=x1}
  let y0=0;for(let i=2;i>=0;i--){const x=L[i][0]*A,y1=L[i][1]*H;for(let y=y0+(i<2?n*.55:4);y<=y1;y+=6)if(i<2)ray(x,y,.75,.75);y0=y1}}
 R.shape(ins,{o:[[1,p.k]],i:[[big?3:2,p.a],[1,p.k]],fill:(a,b)=>{const x=mod(a+3,7)-3,y=mod(b+3,6)-3;return x==0&&y==0?p.a:abs(x)+abs(y)==1?p.k:p.d},z:2});yield;
 // the dovetailed panel that joins the two
 {const X=c0-A,Y=round(H*.25);R.shape((a,b)=>abs(a)<=X+1&&abs(b)<=Y,{i:[[2,p.a],[1,p.k]],fill:(a,b)=>{const m=abs(b)+abs(a)*1.3;return abs(m-Y*.3)<1.4||abs(m-Y*.75)<1.4?p.a:m<Y*.3?p.b:p.g},z:3})}
 // red tongues in the arms, a notched red hexagon, and the dark lozenge veined like a leaf
 R.shape((a,b)=>(q(a)<=2&&abs(b)<=H*.88)||(abs(b)<=2&&q(a)<=A*.88),{o:[[1,p.k]],fill:p.b,z:4});
 R.shape((a,b)=>{const x=st(q(a),3),y=st(b,3);return max(y/(H*.52),x/(A*.64)+y/(H*.52)*.3)<=1&&!(abs(b)>H*.52-6&&q(a)>4&&q(a)<11)},{o:[[1,p.k]],i:[[2,p.b],[1,p.k]],fill:p.b,z:4});
 R.shape((a,b)=>q(a)/(A*.46)+abs(b)/(H*.46)<=1,{o:[[1,p.k]],i:[[1,p.b],[1,p.k]],fill:(a,b)=>q(a)<1||mod(q(a)*.8+abs(b)+400,8)<2.4?p.b:p.c,z:5});
 R.shape((a,b)=>q(a)/(A*.13)+abs(b)/(H*.13)<=1,{o:[[1,p.k]],i:[[2,p.a],[1,p.k]],fill:p.g,z:6});
 for(const x of[1,-1])for(const s of[1,-1])for(const y of[1,-1]){R.put(S('aa..aa/.aaaa./aa..aa'),x*c0+s*A*.42,y*H*.4,F(p.k),1,1);R.put(M.dia,x*c0+s*A*.8,y*H*.12,F(p.b,p.a,p.k))}
 yield;R.done();yield}
/* Taleqan: five octagons in a row on dark blue, in a red border of slanting saw leaves and claws */
function*tal4(g,w,h,p,o){const R=loom(g,w,h,p,o,1.25),big=R.HB>140,W=big?59:R.HB*R.u<125?27:31,P0=big?62:36,G1=big?17:11,G2=big?17:13;R.paint(()=>p.g);
 const sq=ol(mk(3,3,(x,y)=>abs(x)==3&&abs(y)==3?0:x==0&&y==0?'c':abs(x)+abs(y)<=2?'b':'a')),gd=(w0)=>({w:w0,g:p.s,p:15,f:(s,t,P)=>{const x=mod(s,P)-P/2,y=t-(w0-1)/2;return abs(x-y*.9)<1.6&&abs(y)<w0/2-1?p.c:abs(x-y*.9)<2.6&&abs(y)<w0/2?p.k:0},sp:[[sq,F(p.i,p.a,p.k)],[sq,F(p.c,p.b,p.a)],[sq,F(p.a,p.b,p.k)],[sq,F(p.d,p.i,p.a)]],co:[sq,F(p.a,p.i,p.k)]});
 R.frame([ln(p.k,2),gd(G1),ln(p.t2),ln(p.k),{w:W,g:p.a,p:P0},ln(p.k),ln(p.t2),gd(G2),ln(p.b),ln(p.k)]);yield;
 // the wide stripe: a notched slanting leaf, and a stem that bends round a little flower and ends in claws
 {const d0=2+G1+2,k=W/47,ea=R.HA-d0-(W-1)/2,eb=R.HB-d0-(W-1)/2,cols=[[p.c,p.s],[p.d,p.t2],[p.t2,p.d],[p.s,p.c],[p.d,p.b]],mo=cols.map(([c,e])=>pic(-P0/2,-W/2,P0/2,W/2,[p.k,p.a,p.i,p.b,p.d,p.s,p.t2,p.c,p.g],D=>{D.x.scale(P0/50,k);
   D.pg([[-24,-6],[-10,-21],[3,-21],[3,-14],[-1,-14],[-1,-8],[-6,-8],[-6,-2],[-11,-2],[-11,5],[-24,5]],c,p.k,1.2);for(const[x,y]of[[-9,-15],[-14,-9],[-19,-3]])D.ln([[x-3,y+3],[x+4,y-3]],p.a,1.6);
   D.ln([[-24,14],[-16,14],[-16,20],[8,20],[14,14],[14,2],[6,-4],[6,-10]],e,5.5,p.k);D.ln([[-13,14],[8,14]],p.k,1);
   D.pg([[-7,2],[5,2],[5,12],[-7,12]],e==p.t2?p.c:p.t2,p.k,1);D.pg([[-3,5],[1,5],[1,9],[-3,9]],p.i,p.k,1);
   D.ln([[14,-2],[20,-8],[20,-14]],p.i,2,p.k);D.ln([[15,-9],[24,-9]],p.i,2,p.k);D.ln([[17,8],[24,8],[24,14]],p.b,2,p.k)}));
  const row=(H,f)=>{const n=max(1,round((2*H-W*.5)/P0))|1,q=(2*H-W*.3)/n;for(let i=0;i<n;i++)f((i-(n-1)/2)*q,i)};
  row(R.HA-d0-W*.62,(s,i)=>{for(const y of[1,-1])lay(R,mo[mod(i+(y>0?2:0),5)],s*1,y*eb,y,-y,0,1)});row(R.HB-d0-W*.62-(big?0:0),(s,i)=>{for(const x of[1,-1])if(abs(s)<R.HB-d0-W*.9)lay(R,mo[mod(i+(x>0?1:3),5)],x*ea,s,-x,x,1,1)});
  const cr=pic(-W/2,-W/2,W/2,W/2,[p.k,p.a,p.i,p.b,p.d,p.s,p.t2,p.c],D=>{D.x.scale(k,k);D.ln([[-15,15],[-15,-14],[14,-14]],p.d,6,p.k);D.pg([[-6,-6],[12,-6],[12,12],[-6,12]],p.t2,p.k,1.2);D.pg([[-1,-1],[7,-1],[7,7],[-1,7]],p.i,p.k,1.2);D.ln([[3,3],[3.1,3]],p.a,3)});for(const x of[1,-1])for(const y of[1,-1])lay(R,cr,x*ea,y*eb,-x,-y,0,1)}yield;
 const{FA,FB}=R,n=max(3,round(2*FA/(R.V?80:max(64,FB*1.12)))),N=o.full?5:n%2?n:n+1,P=2*FA/N,A=P*.47,H=min(FB*.9,A*1.8),at=Array.from({length:N},(_,i)=>round((i-(N-1)/2)*P)),nr=a=>at.reduce((m,c)=>abs(a-c)<abs(a-m)?c:m,at[0]),q=a=>a-nr(a),id=a=>at.indexOf(nr(a)),ro=k=>(a,b)=>{const x=abs(q(a))/A/k,y=abs(b)/H/k;return max(x,y,(x+y)/1.55)<=1};
 R.shape(ro(1),{o:[[1,p.k]],i:[[1,p.a],[3,(a,b)=>mod(abs(q(a))-abs(b)+300,6)<3?p.t2:p.d],[1,p.k]],fill:p.a,z:2});yield;
 const pal=[[p.s,p.t2],[p.b,p.t2],[p.t2,p.s],[p.b,p.i],[p.s,p.t2]];
 at.forEach((m,i)=>{const[c,e]=pal[i%5],s=pic(-A,-H,A,H,[p.k,p.a,p.c,c,e,p.i,p.d],D=>{D.x.scale(A/50,H/50);
   const pts=[];for(let j=0;j<32;j++){const t=j*TAU/32,r=j%4==0?41:j%4==2?32:27;pts.push([cos(t)*r,sin(t)*r])}D.pg(pts,p.c,p.k,1.3);
   for(let j=0;j<4;j++){D.x.save();D.x.rotate(j*PI/2+PI/4);D.pg([[0,-5],[17,-6],[24,-3],[29,0],[24,3],[17,6],[0,5]],c,e,1.8);D.x.restore()}
   for(let j=0;j<4;j++){D.x.save();D.x.rotate(j*PI/2);D.pg([[0,-8],[12,-9],[25,-9],[25,-5],[34,0],[25,5],[25,9],[12,9],[0,8]],c,e,1.8);D.x.restore()}
   D.pg([[-8,-8],[8,-8],[8,8],[-8,8]],c);for(let j=0;j<4;j++){D.x.save();D.x.rotate(j*PI/2);D.ln([[5,0],[27,0]],p.a,1.8);for(const X of[11,17,23])D.ln([[X,-4],[X,4]],p.a,1.8);D.x.restore()}
   D.pg([[-5,-5],[0,-5],[0,0],[-5,0]],p.i,p.k,.8);D.pg([[0,0],[5,0],[5,5],[0,5]],p.i,p.k,.8);D.pg([[0,-5],[5,-5],[5,0],[0,0]],p.d);D.pg([[-5,0],[0,0],[0,5],[-5,5]],p.d)});lay(R,s,m,0)});
 yield;R.done(.045);yield}
/* Baba Heydar: two joined hexagon pools, a white square in the heart of each */
function*bab4(g,w,h,p,o){const R=loom(g,w,h,p,o,1.4),big=R.HB>130;R.paint(()=>p.g);
 const bx=ol(mk(8,9,(x,y)=>{const m=max(abs(x),abs(y)-1);return m>7?'a':m>6?'k':abs(x)+abs(y)<2?'c':abs(x)+abs(y)<4?'k':abs(x)+abs(y)<7?'b':'s'})),bl=ol(S('a.....a/aa...aa/.aabaa./..bcb../.aabaa./aa...aa/a.....a'));
 R.frame([ln(p.k),dots(p.k,[p.a,p.b,p.d],5,6),ln(p.k),{w:29,g:p.g,p:23,f:(s,t,P)=>{const x=abs(mod(s,P)-P/2);return x<1&&t>4&&t<24?p.t2:0},sp:[[bx,{a:p.a,b:p.d,c:p.a,s:p.t2}],[bl,F(p.d,p.a,p.k)],[bx,{a:p.b,b:p.g,c:p.a,s:p.d}],[bl,F(p.a,p.d,p.k)]],co:[bx,{a:p.a,b:p.d,c:p.a,s:p.b}]},ln(p.k),teeth(p.d,p.a,5,8),ln(p.k)]);yield;
 const{FA,FB,E}=R,X=min(FA,E*1.12),c0=X*.41,A=X*.44,H=FB*.93,q=a=>abs(a)-c0;
 // the four corners and the two ends lie in dark wine red
 R.shape((a,b)=>st(X-abs(a),6)/A+st(FB-abs(b),5)/H*.62<=.3||abs(a)>X,{only:[1],o:[[1,p.k]],i:[[1,p.k],[1,p.b],[1,p.k]],fill:p.t2,z:6});
 const pool=k=>(a,b)=>{const x=q(a),y=st(b,5)/H/k,e=st(max(0,x>0?x:-x),6)/A/k;return y<=1&&e<=1&&e*.78+y*.52<=1||(abs(a)<c0&&y<=.36*k)};
 R.shape(pool(1),{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[2,p.b],[1,p.k]],fill:p.d,z:2});yield;
 // the stepped head at each end, clear of the border
 {const r=round(min((FA-c0-A)*.42,FB*.14));if(r>5)R.shape((a,b)=>st(abs(a)-c0-A-r*.75,3)+st(b,3)<=r,{o:[[1,p.a],[1,p.k]],fill:p.d,z:5})}
 // the white squares, cut in at the middle of their sides
 const S1=round(A*.42),S2=round(min(H*.4,S1*1.05));
 R.shape((a,b)=>{const x=abs(q(a)),y=abs(b);return x<=S1&&y<=S2&&!(x<S1*.22&&y>S2*.8)&&!(y<S2*.22&&x>S1*.8)&&!(x>S1*.8&&y>S2*.8)},{o:[[1,p.k],[2,p.t2],[1,p.k]],fill:p.a,z:3});
 const r=round(min(S1,S2)*.56);R.shape((a,b)=>max(abs(q(a)),abs(b))<=r,{o:[[1,p.k]],i:[[2,p.d],[1,p.k]],fill:p.a,z:4});R.shape((a,b)=>{const x=abs(q(a)),y=abs(b);return min(max(x,y)/.7,x+y)<=r*.92},{o:[[1,p.k]],i:[[2,p.g],[1,p.k]],fill:p.d,z:4});R.put4(ol(M.star),c0,0,F(p.a,p.g,p.d));yield;
 for(const x of[1,-1])for(const s of[1,-1])for(const y of[1,-1]){R.put(HS,x*c0+s*(S1*.9),y*(S2*.92),F(p.g),s,y);R.put(HK,x*c0+s*(S1+11),y*11,F(p.a),s,y);R.put(HK,x*c0+s*11,y*(S2+11),F(p.b),s,y,1)}
 // village flowers with eight petals, lozenges and small signs
 R.strew(2,[p.a,p.g,p.b,p.t2],{seed:12,gap:4,t:1.5,s:p.g,B:[ol(M.r7),ol(loz(8,L4)),ol(M.star6)]});R.strew(3,[p.g,p.d,p.b],{seed:3,gap:2,t:2,big:0});R.strew(6,[p.a,p.d,p.b],{seed:5,gap:3,t:3,B:[ol(M.star6)]});R.strew(1,[p.a,p.d,p.b,p.t2],{seed:9,gap:4,t:1.6,s:p.a,B:[ol(M.r7),ol(loz(8,L4))]});
 yield;R.done(.03);yield}
/* Qazvin: the great carpet of the Etemad factory in the library of the Palais des Nations, with the woven mark */
function*qaz4(g,w,h,p,o){const{cx,cy}=o,vert=h>w*1.1,m=vert?26:h<330?34:44,g1=vert?15:20,B=4+g1+m+(vert?11:17),X=max(cx,w-cx),Y=max(cy,h-cy),FX=X-B,FY=Y-B;
 g.fillStyle=p.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,p,3,1);yield;
 // the red ground is covered by palmettes on winding stems, evenly, with no medallion
 const fp={...p,b:'#5F7FA6',c:p.c,d:'#24305C'},f=field(FX,FY,k=>{k.fillStyle='#000';k.fillRect(0,0,FX+1,FY+1)},fp,{seed:21,scale:1.18,big:1.7,fill:.8});yield;yield*four(g,cx,cy,w,h,f);
 const bp={...p,g:p.d,t:'#2A3868',u:'#141B38',a:'#EFE4CF',b:'#A32C33',c:'#6F93C2',s:'#C9A884',t2:'#7C93A8',d:'#A32C33'},gp={...p,a:'#2B3F78',b:'#E2C7A2',c:'#A32C33',s:'#6B7C6A',d:'#E2C7A2'};
 yield*r2frame(g,w,h,cx,cy,B,function*(g,L){g.fillStyle='#1E2A5A';g.fillRect(0,0,L+9,B);guard(g,L,4,g1,gp,0,gp.b);yield;const e=L-4-g1-m/2,s=e/max(1,round(e/m/1.15))/m;yield*main(g,L,4+g1,m,bp,bp.g,{off:4+g1+m/2,v:0,step:s});yield;guard(g,L,4+g1+m,B-4-g1-m,gp,3,gp.b)});

 const y0=cy-Y>-2?cy-Y+4+g1/2:cy+Y-4-g1/2,ws=['qazvin-4','qazvin-5','qazvin-2','qazvin-1','qazvin-3'].map(n=>WOVEN[n]),k=(g1-4.5)/402,W=ws.reduce((s,q)=>s+q.w*k,0)+4*g1*.16,HW=W/2+g1*.75;
 g.save();g.translate(cx,y0);const H2=g1/2-1;g.beginPath();g.moveTo(-HW+6,-H2);g.lineTo(HW-6,-H2);g.quadraticCurveTo(HW-5,-H2*.45,HW,-H2*.4);g.quadraticCurveTo(HW+4,0,HW,H2*.4);g.quadraticCurveTo(HW-5,H2*.45,HW-6,H2);g.lineTo(-HW+6,H2);g.quadraticCurveTo(-HW+5,H2*.45,-HW,H2*.4);g.quadraticCurveTo(-HW-4,0,-HW,-H2*.4);g.quadraticCurveTo(-HW+5,-H2*.45,-HW+6,-H2);g.closePath();ink(g,'#EBD3AE','#1E2A5A',2.6);
 let x=W/2;ws.forEach((q,i)=>{g.save();g.translate(x-q.w*k,-q.h*k/2);g.scale(k,k);const P=new Path2D(q.d),c=i%2?'#A3262C':'#1C2650';g.fillStyle=g.strokeStyle=c;g.lineWidth=9;g.stroke(P);g.fill(P);g.restore();x-=q.w*k+g1*.16});g.restore();yield}
/* Borujerd: flowering stems and hooked leaves thrown over dark blue; one quarter is drawn, then turned */
function*bor4(g,w,h,p,o){const R=loom(g,w,h,p,o,1.25),big=R.HB>140;R.paint(()=>p.g);
 const T1='#6E9A94',MA='#5E1B28',PK='#E3656B',OR='#DD6A28',BU='#E0B878',GO='#B99A4C',PL='#4A4766',tl=(c1,c2)=>({w:5,g:c1,f:(s,t)=>tri(s,7)*5>t+.6?c2:0});
 // the border: a file of paired apple leaves, each pair in other colours
 const ap=(a,b,c)=>[ol(S('..aaa..bbb../.aaaaa.bbbbb/aaaaaa.bbbbb/.aaaa.k.bbb./...kk.k.k.../ccc.kkkkk.cc/.cc..kkk..c./...cc.k.cc../..cc.kkk.cc.')),{a,b,c,k:p.k}],LF=[ap(BU,T1,PK),ap(p.c,OR,T1),ap(p.i,p.s,PK),ap(PK,T1,BU),ap(OR,p.i,p.c),ap(MA,BU,T1)];
 R.frame([ln(p.k,2),tl(T1,MA),ln(p.k),{w:23,g:p.d,p:17,sp:LF,co:[ol(M.r7),F(BU,T1,p.k)]},ln(p.k),tl(MA,T1),ln(p.d,2),ln(p.k)]);yield;
 const{FA,FB,E}=R,A=min(FA,E*1.18),B=FB,s=big?1:.72,u=a=>a*A,v=b=>b*B,X=q=>q.map(([a,b])=>[u(a),v(b)]);
 const q=pic(0,0,A-1,B-1,[p.k,p.g,p.d,T1,MA,PK,OR,BU,GO,PL,p.i,p.c,p.s],D=>{
  const st1=(q,c,w=3)=>D.ln(X(q),c,w*s,p.k),fl=(a,b,r=8,c=p.d,e=PK)=>{const x=u(a),y=v(b);r*=s;D.pg([[x-r,y-r*.4],[x-r*.4,y-r],[x+r*.4,y-r],[x+r,y-r*.4],[x+r,y+r*.4],[x+r*.4,y+r],[x-r*.4,y+r],[x-r,y+r*.4]],c,p.k);D.ln([[x-r*.55,y-r*.55],[x+r*.55,y+r*.55]],e,1.6*s);D.ln([[x-r*.55,y+r*.55],[x+r*.55,y-r*.55]],e,1.6*s);D.pg([[x-1.5,y-1.5],[x+1.5,y-1.5],[x+1.5,y+1.5],[x-1.5,y+1.5]],BU)},
   sq=(a,b,c,e,r=7)=>{const x=u(a),y=v(b);r*=s;D.pg([[x-r,y-r],[x+r*.5,y-r],[x+r,y-r*.3],[x+r,y+r],[x-r*.4,y+r],[x-r,y+r*.3]],c,p.k);D.pg([[x-r*.3,y-r],[x+r*.5,y-r],[x+r,y-r*.3],[x+r,y+r*.3]],e)},
   lf=(a,b,l,t,c,e)=>D.at(u(a),v(b),s,s,t,D=>{D.pg([[0,0],[l*.3,-l*.24],[l*.7,-l*.24],[l,0],[l*.7,l*.24],[l*.3,l*.24]],c,p.k);D.ln([[l*.15,0],[l*.8,0]],e,1.5)});
  // the stem along the axis with square leaves and tulips
  st1([[.12,0],[.62,0]],T1,3);for(const[a,b,c,e]of[[.33,.13,BU,PL],[.4,.2,PL,p.d],[.46,.1,p.d,PL],[.52,.17,PL,p.d]]){st1([[a-.04,0],[a,b]],a%.12>.06?T1:p.d,2);sq(a,b,c,e)}
  D.at(u(.25),0,s,s,0,D=>{D.pg([[-13,0],[-4,8],[3,5],[12,12],[9,4],[19,0]],p.d,p.k);D.pg([[-8,0],[-2,4],[6,0]],BU);D.ln([[-11,8],[-11,14],[-5,17]],BU,2.6,p.k)});
  // great palmettes at the end of the axis
  D.at(u(.665),0,s*1.05,s*1.05,0,D=>{D.pg([[-16,0],[-12,14],[-6,10],[-3,24],[4,15],[9,24],[15,12],[18,0]],MA,p.k);D.pg([[-12,0],[-8,7],[-2,7],[1,15],[5,8],[12,7],[13,0]],PL);D.pg([[-6,0],[0,5],[8,0]],p.d,p.k)});
  D.at(u(.78),0,s*1.05,s*1.05,0,D=>{D.pg([[-14,0],[-12,5],[-2,6],[6,16],[10,26],[19,24],[19,0]],GO,p.k);D.pg([[-6,0],[4,5],[13,18],[17,17],[17,0]],MA);D.pg([[2,0],[9,6],[14,0]],BU,p.k)});
  D.at(u(.9),0,s,s,0,D=>{D.pg([[-9,0],[-7,18],[0,24],[8,18],[14,22],[16,0]],PL,p.k);for(const y of[4,10,16])D.ln([[-4,y*.7],[11,y]],T1,2);D.pg([[-4,0],[2,6],[9,0]],p.d,p.k)});
  st1([[.93,.02],[.985,.2]],T1,3);st1([[.93,.02],[.99,.1]],PL,2);
  // the crooked branch at the side with its round red flowers
  st1([[.0,.42],[.06,.47],[.13,.6],[.36,.62]],p.d,3);for(const[a,b,a1,b1]of[[.08,.84,.07,.5],[.17,.9,.13,.6],[.25,.74,.2,.61],[.27,.92,.23,.68],[.35,.76,.31,.62]]){st1([[a1,b1],[a1+(a-a1)*.4,b1+.03],[a,b]],p.d,2);fl(a,b,b>.86?7:8.5)}
  st1([[.13,.6],[.17,.45],[.24,.42]],PL,2);fl(.16,.36,6,MA,OR);lf(.23,.42,16,.1,p.d,PL);st1([[.31,.62],[.33,.45]],p.d,2);sq(.34,.42,p.d,BU,6);
  st1([[.42,.56],[.38,.72],[.31,.8],[.27,.985]],T1,3);lf(.42,.56,15,-.3,BU,OR);
  // the hooked leaf in its string of pearls
  st1([[.4,.4],[.43,.34],[.43,.2],[.62,.2],[.62,.74],[.58,.8],[.44,.8]],p.d,2);for(const[a,b]of[[.64,.27],[.645,.36],[.645,.45],[.645,.54],[.645,.63],[.64,.72],[.6,.82],[.55,.86],[.5,.86],[.45,.86]])D.ci(u(a),v(b),3.4*s,BU,p.k);
  {const L=(k,m)=>{const P=(a,b)=>[u(.525+(a-.525)*k),v(.5+(b-.5)*m)];return[P(.45,.7),P(.55,.72),P(.605,.64),P(.605,.3),P(.55,.29),P(.47,.31),P(.55,.38),P(.555,.44),P(.54,.6),P(.5,.6),P(.485,.52),P(.5,.46),P(.47,.44),P(.45,.52)]};D.pg(L(1,1),MA,T1,1.6*s);D.pg([[.47,.665],[.548,.685],[.59,.62],[.592,.34],[.556,.325],[.52,.325],[.572,.38],[.572,.5],[.555,.63],[.495,.635]].map(([a,b])=>[u(a),v(b)]),GO);D.ln(X([[.505,.52],[.52,.5],[.515,.47]]),T1,2*s)}
  // a stepped wedge at the edge of the field
  D.pg(X([[.36,1.02],[.4,.86],[.5,.82],[.6,.82],[.69,1.02]]),PL,p.k);D.pg(X([[.4,1.02],[.44,.9],[.53,.9],[.53,1.02]]),T1);D.pg(X([[.56,1.02],[.56,.89],[.62,.89],[.66,1.02]]),MA);D.pg(X([[.66,1.02],[.665,.86],[.7,.8],[.71,1.02]]),BU,p.k);
  // the comb loops of the ends
  st1([[.735,.15],[.735,.86],[.78,.92],[.88,.92],[.915,.84],[.915,.36]],T1,3);for(let i=0;i<7;i++){const b=.27+i*.09;D.pg(X([[.765,b-.03],[.825,b+.005],[.765,b+.03]]),i%2?PK:p.d,p.k);if(i>1)D.pg(X([[.893,b-.03],[.845,b],[.893,b+.03]]),i%2?p.d:PK,p.k)}for(const[a,b]of[[.8,.86],[.85,.84]])D.pg(X([[a-.02,b+.03],[a,b-.1],[a+.02,b+.03]]),PK,p.k);
  for(let i=0;i<5;i++)sq(.7,.3+i*.135,i%2?MA:PL,p.d,5.5);for(let i=0;i<5;i++)fl(.965,.42+i*.125,5.5,i%2?PL:MA,PK);
  lf(.725,.13,15,.4,BU,OR);D.at(u(.9),v(.27),s,s,0,D=>{D.pg([[-22,0],[-14,-6],[-8,-14],[6,-14],[12,-6],[21,0],[12,6],[6,14],[-8,14],[-14,6]],OR,p.k);D.pg([[-10,0],[-4,-7],[5,-7],[10,0],[5,7],[-4,7]],GO,p.k);D.ln([[-4,0],[5,0]],OR,3);D.ln([[-8,-14],[6,-14]],T1,2.5);D.ln([[-8,14],[6,14]],T1,2.5)});
  // the cross of gold in the middle, its long arms along the width
  D.pg(X([[0,0],[.0,.42],[.012,.4],[.03,.4],[.03,.12]]),BU,p.k);D.pg(X([[0,.14],[0,.34],[.014,.3],[.014,.16]]),T1,p.k);D.pg([[0,v(.86)],[u(.05),v(.76)],[0,v(.62)]],MA,PL,1.6*s);st1([[0,.42],[0,.86]],BU,2);
  D.pg(X([[0,0],[.02,.07],[.09,.06],[.12,.1],[.145,.05],[.16,0]]),BU,p.k);D.ln(X([[.05,.1],[.11,.15],[.15,.24],[.12,.3],[.1,.27]]),BU,3.4*s,p.k);lf(.045,.13,22,.5,PL,T1);lf(.06,.27,15,.2,MA,PK);D.pg([[0,0],[u(.05),0],[u(.035),v(.13)],[0,v(.2)]],MA,p.k);D.ci(0,0,7*s,T1,p.k);D.ci(0,0,3.4*s,p.i,p.k)
 });yield;lay4(R,q);yield;
 R.scatter(1,{seed:5,gap:3,n:1500,l:[{s:M.r4,sym:1,P:[F(p.d,PK,BU),F(PL,T1,BU)]},{s:M.dia,sym:1,P:[F(p.d,BU,T1),F(T1,MA,BU)]}]});R.scatter(1,{seed:6,gap:3,n:1500,l:[{s:M.dot,sym:1,P:[F(p.d,BU),F(T1,p.i)]}]});if(FA>A+20)R.strew(1,[p.d,T1,BU,PL],{seed:3,gap:4});
 yield;R.done(.03);yield}
/* Kharaqan: the blue medallion with two peacocks and rams' horns, crosses in the border */
function*kha4(g,w,h,p,o){const R=loom(g,w,h,p,o,1.25),big=R.HB>140,W=big?27:21;R.paint(()=>p.g);
 const RD=p.a,PK='#D0625A',GO=p.b,YE='#E5B22E',GR='#4E7236',BL='#2F6A86',NV='#1C2C4C',DG='#1F4038',pal=[p.k,RD,PK,GO,YE,GR,BL,NV,DG,p.i,p.d,p.g];
 // the border: birds drawn down to a six-sided sign, a cross in each
 const bd=(c,e)=>pic(-15,-W/2,15,W/2,pal,D=>{D.x.scale(1,W/27);D.ln([[-15,0],[15,0]],p.k,3);for(const s of[1,-1]){D.pg([[-15,s*3],[-11,s*3],[-11,s*9],[-15,s*9]],p.k);D.pg([[-15,s*5],[-13,s*5],[-13,s*7],[-15,s*7]],RD);D.pg([[15,s*3],[11,s*3],[11,s*9],[15,s*9]],p.k);D.pg([[15,s*5],[13,s*5],[13,s*7],[15,s*7]],RD)}
   D.pg([[-9,-5],[-13,-12],[4,-12],[9,-5],[9,5],[13,12],[-4,12],[-9,5]],c,p.k,1.2);D.ln([[0,-6],[0,6]],e,2);D.ln([[-6,0],[6,0]],e,2);for(const[x,y,X,Y]of[[-2,-6,2,-6],[-2,6,2,6],[-6,-2,-6,2],[6,-2,6,2]])D.ln([[x,y],[X,Y]],e,1.4)}),BD=[bd(RD,BL),bd(DG,PK),bd(RD,GR),bd(NV,PK)];
 R.frame([ln(p.k,2),{w:5,g:RD,f:(s,t)=>mod(s,9)<4&&t>1&&t<4&&mod(s,9)<3?p.i:t==0?p.k:0},ln(p.k),{w:W,g:GO,p:30},ln(p.k),{w:7,g:RD,f:(s,t)=>{const x=mod(s+t,10);return x<3&&t>1&&t<5?p.i:x==3&&t>1&&t<5?p.k:0}},ln(p.k),ln(RD)]);yield;
 {const d0=8+(W-1)/2,ea=R.HA-d0,eb=R.HB-d0,row=(H,f)=>{const n=max(1,round((2*H-W)/30))|1,q=(2*H-W)/n;for(let i=0;i<n;i++)f((i-(n-1)/2)*q,i)};row(ea,(s,i)=>{for(const y of[1,-1])lay(R,BD[mod(i+(y>0?0:2),4)],s,y*eb,y,-y,0,1)});row(eb,(s,i)=>{for(const x of[1,-1])lay(R,BD[mod(i+(x>0?1:3),4)],x*ea,s,-x,x,1,1)});
  const cr=pic(-W/2,-W/2,W/2,W/2,pal,D=>{D.x.scale(W/27,W/27);D.pg([[-10,-5],[-5,-10],[5,-10],[10,-5],[10,5],[5,10],[-5,10],[-10,5]],RD,p.k,1.2);D.ln([[0,-6],[0,6]],p.i,2.4);D.ln([[-6,0],[6,0]],p.i,2.4)});for(const x of[1,-1])for(const y of[1,-1])lay(R,cr,x*ea,y*eb,x,y,0,1)}
 const{FA,FB,E}=R,A=min(FA,E*1.12),B=FB,s=big?1:.7,u=a=>a*A,v=b=>b*B,X=q=>q.map(([a,b])=>[u(a),v(b)]);yield;
 const crab=(D,x,y,k,c,e)=>D.at(x,y,k,k,0,D=>{const q=[[-9,-9],[-9,-15],[-13,-19],[-5,-19],[-5,-12],[-2,-12],[-4,-20],[4,-20],[2,-12],[5,-12],[5,-19],[13,-19],[9,-15],[9,-9]],P=[];for(let i=0;i<4;i++)q.forEach(([a,b])=>P.push([[a,b],[-b,a],[-a,-b],[b,-a]][i]));D.pg(P,c,e,1.8);D.pg([[-9,-9],[9,-9],[9,9],[-9,9]],c);D.pg([[-7,-7],[7,-7],[7,7],[-7,7]],c,BL,1.2);D.fl(0,0,6,4,YE,YE,GR,p.k)}),
  octo=(D,x,y,k)=>D.at(x,y,k,k,0,D=>{D.pg([[-12,-5],[-5,-12],[5,-12],[12,-5],[12,5],[5,12],[-5,12],[-12,5]],PK,p.k);for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]]){D.pg([[a*4,b*10],[a*10,b*4],[a*9,b*9]],GR);D.ln([[a*7.5,b*7.5],[a*7.6,b*7.5]],YE,3)}D.pg([[-8,0],[0,-8],[8,0],[0,8]],BL,p.k);D.ln([[-2,0],[2,0]],YE,3)}),
  cup=(D,x,y,k,r)=>D.at(x,y,k,k,r,D=>{D.pg([[-13,0],[2,-13],[9,-13],[14,-6],[14,6],[9,13],[2,13]],RD,p.k);D.pg([[-8,0],[3,-9],[10,-6],[10,6],[3,9]],GR);D.pg([[-4,0],[4,-6],[9,0],[4,6]],BL,p.k);D.pg([[8,-12],[14,-7],[14,7],[8,12],[7,7],[10,4],[10,-4],[7,-7]],YE,p.k);D.ln([[0,0],[5,0]],PK,2)});
 const Lm=.5,Wm=.66; // half length and half width of the medallion
 const q=pic(0,0,A-1,B-1,pal,D=>{
  const edge=[[Lm,0],[Lm*.6,Wm*.52],[Lm*.66,Wm*.66],[Lm*.52,Wm*.98],[Lm*.4,Wm],[Lm*.22,Wm*.74],[Lm*.13,Wm*.92],[0,Wm*.96]],poly=[[0,0],...edge];
  // gold teeth on the slope, green on the lobe
  for(let i=1;i<9;i++){const t=i/9.6,a=Lm*(1-.4*t),b=Wm*.52*t;D.pg(X([[a+.012,b-.012],[a+.012+.03,b+.055],[a-.034,b+.035]]),GO,RD,1)}
  D.x.strokeStyle=RD;const P=X(edge);D.ln(P,RD,15*s);D.ln(P.slice(0,3),GO,12*s);D.ln(P.slice(2,6),GR,12*s);D.ln(P.slice(5),GO,12*s);D.pg(X(poly),p.d);D.ln(P,RD,6*s);
  // prongs with rams' horns that reach inwards
  for(const[a,b,b1,t]of[[.2,Wm*.78,Wm*.5,0],[.62,Wm*.56,Wm*.42,.5]]){const x=u(Lm*a),y0=v(b),y1=v(b1);if(!t)D.ln([[x,y0],[x,y1]],RD,9*s);D.at(x,y1,s,s,t?.9:0,D=>{for(const e of[1,-1])D.ln([[0,0],[e*9,-1],[e*12,5],[e*8,9]],RD,3.6);D.pg([[-4,-6],[4,-6],[5,0],[-5,0]],YE,p.k)})}
  for(const[a,b]of[[.42,.8],[.05,.72],[.36,.55]])D.fl(u(Lm*a),v(Wm*b),4.5*s,4,YE,GO,GR,p.k);
  // the flowers at the tip of the inside
  D.at(u(Lm*.74),0,s,s,0,D=>{D.fl(0,0,13,8,YE,GR,RD,p.k);D.ci(0,0,3,BL,p.k);D.pg([[-14,0],[-21,5],[-23,0]],p.i,p.k)});D.fl(u(Lm*.7),v(.16),7*s,6,PK,GR,YE,p.k);D.ln(X([[Lm*.56,0],[Lm*.56,.15]]),RD,1.6*s);cup(D,u(Lm*.55),v(.19),.5*s,PI/2);
  // the horns at the point of the medallion
  D.at(u(Lm)+5*s,0,s,s,0,D=>{D.ln([[0,0],[13,0]],GO,6,p.k);D.ln([[12,2],[16,10],[10,19],[2,19],[2,14]],GO,4,p.k)});
  // the field: crab flowers, round flowers and yellow-capped cups on red stems
  D.ln(X([[.66,.3],[.6,.52],[.44,.86]]),RD,2.4*s,p.k);D.ln(X([[.66,.3],[.75,.2]]),RD,2.4*s,p.k);D.ln(X([[.1,.78],[.28,.88]]),RD,2*s,p.k);
  octo(D,u(.6),v(.42),s);crab(D,u(.49),v(.83),s*.8,RD,YE);octo(D,u(.37),v(.87),s*.75);crab(D,u(.0),v(.84),s*.72,RD,GO);cup(D,u(.17),v(.85),s*.85,-PI/2);cup(D,u(.62),v(.69),s*.95,PI/2+.3);octo(D,u(.25),v(.87),s*.6);
  // the end of the field: a two-handled vase with a high palmette, a peacock beside it, and a tree
  D.ln(X([[.66,0],[.8,0]]),RD,3*s,p.k);D.at(u(.715),0,s,s,0,D=>{D.pg([[-15,0],[-11,8],[-4,7],[-1,17],[7,17],[12,9],[18,7],[22,0]],RD,p.k);D.pg([[-6,0],[1,9],[9,0]],GO,p.k);D.ln([[-9,9],[-3,14]],BL,3);D.ln([[13,8],[8,14]],BL,3);D.ci(1,0,2.6,YE,p.k)});
  D.ln(X([[.7,.05],[.64,.12],[.6,.22]]),RD,3*s,p.k);
  D.at(u(.83),0,s,s,0,D=>{D.ln([[-7,3],[-20,12]],GO,2.6,p.k);D.ln([[-5,5],[-14,17]],GO,2.6,p.k);D.pg([[-5,0],[-5,11],[-2,13],[18,9],[24,4],[24,0]],PK,p.k);D.pg([[-3,0],[-3,7],[8,3],[11,0]],GR);for(const x of[11,15,19])D.ln([[x,0],[x,6]],BL,1.6);D.ln([[-4,12],[-8,18],[-3,21]],RD,3,p.k);D.ln([[2,14],[2,20],[8,20],[8,14]],YE,2.2,p.k);D.ln([[25,3],[23,12],[28,12]],RD,2.6,p.k)});D.ci(u(.955),0,6*s,PK,p.k);D.ci(u(.955),0,2.5*s,GR);
  // the peacock: upright, its feet to the border, its tail falling back
  D.at(u(.845),v(.3),s*1.12,s*1.12,0,D=>{D.ln([[20,3],[29,2]],RD,2,p.k);D.ln([[20,9],[29,9]],RD,2,p.k);for(const y of[2,9])D.ln([[29,y-4],[31,y+4]],RD,1.8);D.pg([[-20,-6],[-24,-1],[-19,3],[-8,8],[-2,16],[13,22],[23,38],[31,41],[31,34],[24,20],[20,10],[21,2],[12,-4],[-6,-5]],GO,RD,1.6);for(let i=0;i<9;i++)D.ln([[-12+i*4.4,-2+i*2.6],[-10+i*4.4,3+i*3.2]],i%2?RD:PK,1.8);D.ln([[6,-3],[18,0]],GR,2);D.ln([[-3,15],[2,22],[9,20]],RD,2.2,p.k);D.ci(-19,-1,2.4,YE,p.k);D.ln([[-24,-1],[-26,-7],[-23,-9]],GR,2.2,p.k);D.ln([[-15,-6],[-10,-11]],RD,2)});
  D.at(u(.965),v(.68),s,s,0,D=>{D.ln([[4,-22],[4,22]],RD,6,p.k);D.ln([[3,0],[-26,0]],RD,8,p.k);for(const e of[1,-1]){D.ln([[-22,e*3],[-34,e*10],[-46,e*11],[-49,e*19]],RD,4.4,p.k);D.ln([[-14,e*3],[-22,e*14],[-36,e*18],[-40,e*25]],RD,4.4,p.k)}D.ln([[-26,0],[-52,0]],RD,5,p.k);for(const x of[-6,-13,-20])D.ln([[x,-1.5],[x,1.5]],BL,2.4);D.pg([[-9,7],[-22,20],[-6,23]],BL,PK,1.2);D.pg([[-5,-7],[-16,-13],[-2,-19]],BL,PK,1.2);D.ci(-9,18,2,YE);D.ci(-7,-14,1.6,YE)});
  crab(D,u(.775),v(.68),s*.78,RD,YE);octo(D,u(.8),v(.49),s*.62);octo(D,u(.76),v(.9),s*.72);
 });yield;lay4(R,q);yield;
 // the pair of peacocks inside is not mirrored but turned, each beside its stem
 const pc=pic(-46*s,-34*s,46*s,40*s,pal,D=>{D.x.scale(s,s);D.ln([[-40,-2],[-20,-2],[-8,-8],[16,-8]],GR,2.6,p.k);D.pg([[-46,-2],[-36,-9],[-30,-5],[-24,-11],[-22,-2],[-24,7],[-30,1],[-36,5]],PK,p.k);for(const[x,y]of[[-10,-20],[2,-21],[14,-19]]){D.ln([[x+2,-8],[x,y+5]],RD,2);D.pg([[x-5,y+5],[x,y-7],[x+5,y+5]],x==2?YE:PK,p.k);D.ln([[x,y+3],[x,y]],GR,2)}
  D.ln([[-3,24],[-5,33],[-9,34]],YE,2,p.k);D.ln([[3,25],[2,34],[-2,35]],YE,2,p.k);
  D.pg([[8,14],[18,18],[32,30],[41,41],[27,39],[14,31],[4,26]],PK,p.k,1.2);for(const i of[0,1,2,3])D.ln([[11+i*6,26+i*3.6],[15+i*6,20+i*4]],RD,2);
  D.pg([[-15,-2],[-6,-2],[-4,6],[3,10],[13,14],[12,22],[4,27],[-7,26],[-14,18]],PK,p.k,1.2);D.pg([[-14,8],[-4,7],[-2,12],[-13,14]],YE,p.k,.8);D.pg([[0,10],[8,6],[17,12],[13,20],[3,19]],GO,p.k,1);for(const x of[4,8,12])D.ln([[x,11],[x-1,17]],RD,1.4);
  D.ln([[-15,1],[-21,4]],YE,2.4,p.k);D.ln([[-10,1],[-9.8,1]],p.i,3.4,p.k);for(const x of[-14,-10,-6])D.ln([[-10,-4],[x,-9]],GR,1.8)});
 lay(R,pc,-15*s,-19*s,1,-1);lay(R,pc,15*s,19*s,-1,1);yield;
 R.scatter(1,{seed:4,gap:4,n:900,l:[{s:M.r5,sym:1,P:[F(PK,BL,YE),F(RD,GR,YE)]}]});R.scatter(1,{seed:5,gap:3,n:1500,l:[{s:M.dia,sym:1,P:[F(BL,RD,YE),F(RD,YE,GR)]}]});if(FA>A+24)R.strew(1,[RD,BL,YE,PK],{seed:7,gap:4});
 yield;R.done(.035);yield}
/* Herki: the kilim of level bands, two halves joined, scorpions and rams' horns */
function*her4(g,w,h,p,o){const R=loom(g,w,h,p,o,1.25),big=R.HB>140;R.paint(()=>p.g);
 const RD=p.g,OR=p.a,NV=p.d,YE=p.c,GR=p.s,WH=p.i,GY=p.t2,TL='#2E5560',BR='#5B4A44',pal=[p.k,RD,OR,NV,YE,GR,WH,GY,TL,BR,'#A8323A'],CR='#A8323A',
  hookb=(bg,c,w0=7,P=9)=>({w:w0,g:bg,f:(s,t)=>{const x=mod(s*(s<0?-1:1),P);return t==1&&x<P-2?c:x<2&&t<=w0-2&&t>0?c:t==w0-2&&x<5?c:t==w0-3&&x>=3&&x<5?c:0}}),
  slant=(w0=9)=>({w:w0,g:OR,f:(s,t)=>{const x=mod(s+t,24);return x<1.5||(x>=12&&x<13.5)?WH:x>=13.5?(x>17&&x<21?RD:NV):0}});
 R.frame([ln(p.k),hookb(WH,p.k),ln(p.k),slant(big?11:9),ln(p.k),hookb(NV,WH),ln(p.k)],1);yield;
 const{FA,FB}=R,sm=5,Wh=FB-sm,nt=max(1,round(Wh/64)),tw=Wh/nt,n=max(3,round(2*FA/(big?54:50)))|1,L=2*FA/n;
 const hx=(D,a,b,c,f,k,lw)=>D.pg([[-a,0],[-a*c,-b],[a*c,-b],[a,0],[a*c,b],[-a*c,b]],f,k,lw);
 const saw=(D,q,c,l,m)=>{for(let i=0;i<q.length;i++){const[a,b]=q[i],[e,f]=q[(i+1)%q.length],d=hypot(e-a,f-b),z=max(1,round(d/m));for(let j=0;j<z;j++){const t=(j+.5)/z,x=a+(e-a)*t,y=b+(f-b)*t,X=(f-b)/d,Y=-(e-a)/d;D.pg([[x-(e-a)/z*.42,y-(f-b)/z*.42],[x+X*l,y+Y*l],[x+(e-a)/z*.42,y+(f-b)/z*.42]],c)}}};
 // one tile of every kind of band, 64 wide and 54 along
 const T0={
  ring:(D,i)=>{hx(D,31,24,.42,WH,p.k,1);hx(D,26,19.5,.42,i?RD:NV,p.k,1);hx(D,21,15,.42,i?NV:CR);const z=i?WH:YE;D.pg([[-9,-9],[9,-9],[9,9],[-9,9]],i?CR:NV,p.k,1);D.ln([[-6,5],[-6,-5],[2,-5],[2,1],[-2,1]],z,2);D.ln([[6,-5],[6,5],[-2,5]],z,2)},
  gate:(D,i)=>{hx(D,31,25,.5,OR,p.k,1);D.pg([[-24,0],[-11,-19],[11,-19],[24,0],[11,19],[-11,19]],RD,p.k,1);D.pg([[-18,0],[-8,-14],[8,-14],[18,0],[8,14],[-8,14]],[NV,TL,GR][i%3],WH,1);
   // the hooked figure inside
   D.ln([[0,-12],[0,12]],i%2?YE:OR,3,p.k);for(const s of[1,-1])for(const y of[-5,5])D.ln([[0,y],[s*9,y],[s*9,y+(y<0?5:-5)]],i%2?YE:OR,2.2,p.k);for(const s of[1,-1])D.ln([[-4,s*12],[4,s*12]],i%2?YE:OR,2)},
  ram:(D,i)=>{// the white tree of rams' horns
   D.ln([[0,-24],[0,24]],WH,3,p.k);for(const s of[1,-1]){for(const[y,l]of[[-17,17],[-7,11],[7,11],[17,17]]){const e=y<0?-1:1;D.ln([[0,y],[s*l,y+e*3],[s*(l+5),y-e*2],[s*(l+1),y-e*7],[s*(l-4),y-e*4]],WH,2.4,p.k)}}D.pg([[-4,0],[0,-5],[4,0],[0,5]],YE,p.k,1)},
  sun:(D,i)=>{const q=[[-17,0],[-8,-15],[8,-15],[17,0],[8,15],[-8,15]];saw(D,q,p.k,10,8);saw(D,q,CR,8,8);D.pg(q,CR,p.k,1);D.pg([[0,-11],[13,0],[0,11]],YE);D.pg([[0,-11],[-13,0],[0,11]],WH);for(const y of[-5,0,5])D.ln([[-9+abs(y),y],[9-abs(y),y]],i%2?NV:p.k,2.4)},
  scor:(D,i)=>{hx(D,31,24,.62,NV,WH,1.2);hx(D,25,19,.6,i%2?CR:TL,p.k,1);// the scorpion: one bar, clawed above and below
   const c=YE;D.ln([[0,-13],[0,13]],c,4,p.k);for(const s of[1,-1])for(const e of[1,-1]){D.ln([[0,e*11],[s*7,e*14],[s*12,e*9],[s*8,e*5]],c,2.6,p.k);D.ln([[0,e*3],[s*8,e*1.5]],c,2,p.k)}D.pg([[-4,0],[0,-4],[4,0],[0,4]],CR,p.k,1)},
  brac:(D,i)=>{for(const s of[1,-1]){D.ln([[s*6,-22],[s*22,-22],[s*22,-12],[s*13,-12],[s*13,12],[s*22,12],[s*22,22],[s*6,22]],WH,3,p.k);D.pg([[s*17,-6],[s*28,-6],[s*28,6],[s*17,6]],i%2?OR:YE,p.k,1)}D.pg([[-8,-8],[0,-14],[8,-8],[8,8],[0,14],[-8,8]],CR,p.k,1);D.ln([[-4,-4],[4,4]],YE,2.4);D.ln([[-4,4],[4,-4]],YE,2.4)}};
 // the order of the bands, along the carpet
 const O=[['ring',RD,2],['gate',NV,2],['ram',BR,0],['gate',TL,2],['scor',RD,2],['ram',NV,0],['gate',RD,2],['brac',NV,2]],tiles={},tile=(k,i)=>tiles[k+i]||(tiles[k+i]=pic(-tw/2,-L/2,tw/2,L/2,pal,D=>{const z=min(L/54,tw/64);D.x.scale(tw/64,z);T0[k](D,i)}));
 R.paint((a,b,z)=>{if(z==9)return 0;const i=max(0,min(n-1,floor((a+FA)/L))),t=a+FA-i*L;return t<1&&i?WH:t<2&&i?p.k:O[mod(i,8)][1]});yield;
 for(let i=0;i<n;i++){const[k,bg]=O[mod(i,8)],a=-FA+(i+.5)*L;for(const y of[1,-1])for(let j=0;j<nt*(k=='ram'?2:1);j++){const c=y*(sm+(k=='ram'?(j+.5)*tw/2:(j+.5)*tw));
   if(k=='ram'){const m=mod(j,2);if(tw>46||!m)lay(R,tile(m?'sun':'ram',i%2),a,y*(sm+(tw>46?(j+.5)*tw/2:(j+1)*tw/2)),1,1,1)}else lay(R,tile(k,mod(i+j,k=='gate'?3:2)),a,c,1,y,1)}if(i%2)yield}
 // the seam where the two halves are sewn together
 R.paint((a,b,z)=>{if(z==9||abs(b)>sm)return 0;const t=abs(b);if(t==sm)return p.k;const x=mod(a+(b<0?4:0),9);return t<1?p.k:t==1?WH:x<2?WH:t==4&&x<5?WH:NV},8);
 // little signs in the free ground: stars, forks, birth signs and butterflies
 {const G=O.map(q=>ci(q[1])),small=[[M.dia,[F(YE,CR,WH),F(WH,NV,OR),F(OR,YE,p.k)]],[M.ess,[F(WH),F(YE),F(OR)]],[M.star,[F(WH,CR,YE),F(YE,p.k,WH)]],[M.dot,[F(YE,WH),F(WH,OR)]],[M.bfly,[F(OR,YE,WH)]],[S('a.a.a/.aaa./..a../..a..'),[F(WH),F(YE)]]],r=rng(8);
  for(let t=0;t<(big?5200:3200);t++){const a=round((r()*2-1)*(FA-5)),b=round((r()*2-1)*(FB-5)),[s,P]=small[floor(r()*small.length)],i=max(0,min(n-1,floor((a+FA)/L))),c=G[mod(i,8)],hw=(s.h>>1)+2,hh=(s.w>>1)+2;let ok=1;for(let y=-hh;y<=hh&&ok;y++)for(let x=-hw;x<=hw;x++){const k=R.at(a+x,b+y);if(k<0||R.C[k]!=c){ok=0;break}}if(ok)R.put(s,a,b,P[floor(r()*P.length)],1,1,1)}}
 yield;R.done(.05);yield}
/* Sangsar: the lying cushion rug with a brick dome between two minarets, peacocks and vases, in undyed and dyed wool */
function*san4(g,w,h,p,o){const R=loom(g,w,h,p,o,1,1);R.paint(()=>p.g);
 const RD=p.a,DR='#6B2530',BL=p.c,GR=p.s,OR='#CC6E3C',BR=p.b,CR=p.i,TE='#2F6D6A',pal=[p.k,RD,DR,BL,GR,OR,BR,CR,TE,p.g,p.d,'#7FA3AE'],LB='#7FA3AE',lf=ol(M.leaf);
 R.frame([ln(p.k,2),dots(p.d,[RD,CR,BL],7,8),ln(CR),ln(p.k),{w:25,g:p.d,p:24,f:vine(GR,p.k,25,.45),sp:[[ol(M.r8),F(RD,CR,BL)],[ol(M.palm),F(OR,DR,CR,GR)],[ol(M.r8),F(BL,CR,RD)],[ol(M.r7),F(CR,OR,DR)]],co:[ol(M.r8),F(CR,RD,BL)]},ln(p.k),ln(CR),dots(DR,[CR,OR,LB],7,8),ln(p.k)]);yield;
 const{FA,FB}=R,s=min(FB/190,FA/185),m=max(1,round(FB/(190*s))),n=max(1,round(FA/(305*s))),hw=FA/n,hh=FB/m,sx=hw/s,sy=hh/s,kx=sx/305,ky=sy/190;
 // half of the scene: x from the middle outwards, y down to the ground
 const H=pic(0,-hh,hw,hh,pal,D=>{const x=D.x;x.scale(s,s);const by=sy-4,X=a=>a*kx,fl=(a,b,r,c)=>D.fl(a,b,r,r>8?8:6,...[[RD,CR,BL],[OR,DR,CR],[BL,LB,RD],[CR,RD,OR]][c],p.k),
   tw=(a,b,A,B,c=GR)=>D.ln('M'+a+' '+b+'Q'+(a+A)/2+' '+(b+B)/2+' '+A+' '+B,c,1.8,p.k),leafs=(a,b,t,l=9,c=GR)=>D.at(a,b,1,1,t,D=>D.sp('M0 0Q'+l*.5+' '+-l*.45+' '+l+' 0Q'+l*.5+' '+l*.45+' 0 0Z',c,p.k,.8));
  // the ground with small plants
  D.ln([[0,by],[sx,by]],GR,3,p.k);for(let i=0;i<9;i++){const a=X(100+i*24);D.ln([[a,by],[a,by-7]],GR,1.6);D.ci(a,by-9,2.6,[RD,OR,BL][i%3],p.k)}
  // the bouquets in the dark red vases, at both ends
  const vx=X(246),bq=[[-34,-26,2],[-30,-58,1],[-10,-84,0],[14,-92,1],[34,-66,0],[38,-34,1],[4,-52,3],[-14,-30,1],[18,-28,0]];for(const[a,b]of bq)tw(vx,by-78,vx+a,by-84+b);for(const[a,b]of bq){leafs(vx+a*.6,by-84+b*.55,a<0?PI+.6:-.6,11);leafs(vx+a*.85,by-84+b*.8,a<0?-2.2:-1,9)}for(const[a,b,c]of bq)fl(vx+a,by-84+b,c==1?11:9.5,c);
  D.at(vx,by,1,1,0,D=>{D.sp('M-18 -78L18 -78L14 -66Q30 -50 24 -30Q19 -14 9 -9L16 -2L-16 -2L-9 -9Q-19 -14 -24 -30Q-30 -50 -14 -66Z',DR,p.k,1.3);D.ln('M-24 -46Q0 -38 24 -46',CR,1.8);D.ln('M-23 -28Q0 -20 23 -28',OR,1.8);D.pg([[0,-43],[6,-35],[0,-27],[-6,-35]],OR,p.k,.8);D.ln([[-17,-75],[17,-75]],RD,2.4)});
  // a slender footed vase with a fan of blossoms, on which the peacock stands
  const px=X(158);D.at(px,by,1,1,0,D=>{D.sp('M-13 -70L13 -70L7 -56Q18 -44 13 -30Q9 -20 4 -17L4 -10L12 -2L-12 -2L-4 -10L-4 -17Q-9 -20 -13 -30Q-18 -44 -7 -56Z',CR,p.k,1.3);D.ln([[-13,-40],[13,-40]],RD,3);D.ln([[-10,-29],[10,-29]],BL,2.4);D.ln([[-9,-66],[9,-66]],BR,2)});
  for(const t of[-.95,-.5,0,.5,.95]){tw(px,by-70,px+sin(t)*32,by-72-cos(t)*30,TE);fl(px+sin(t)*34,by-74-cos(t)*32,8,t?abs(t)>.7?0:2:1)}
  // the green dragon-like leaf that curls beside the minaret
  D.at(X(116),by,1,1,0,D=>{D.sp('M2 -2Q-18 -16 -9 -38Q-1 -56 -8 -70Q-12 -88 6 -92Q16 -91 13 -82Q8 -87 3 -82Q-1 -76 4 -66Q12 -50 5 -34Q-2 -18 7 -2Z',TE,p.k,1.4);D.ln('M3 -6Q-9 -18 -2 -36Q6 -53 -2 -70Q-5 -82 4 -87',LB,1.8);for(let i=0;i<4;i++)D.ln([[-7+i%2*3,-20-i*13],[1+i%2*3,-15-i*13]],GR,1.6)});
  // the peacock: head towards the middle, the tail sweeping down and out
  const ax=X(104),ay=-sy+62*ky;D.at(ax,ay,1,1,0,D=>{
   D.sp('M14 2Q52 -6 98 34Q138 72 132 112Q118 128 98 108Q64 84 40 44Q22 26 10 24Z',BL,p.k,1.6);
   for(const[a,b,r]of[[52,22,5],[72,34,5.6],[90,52,6.2],[106,72,6.8],[118,94,7.4],[64,48,4.6],[82,68,5.4],[98,90,6]]){D.el(a,b,r*1.35,r,.8,TE,p.k,.8);D.el(a+1,b+1,r*.75,r*.55,.8,OR);D.ci(a+2,b+2,1.5,CR)}for(let i=0;i<7;i++)D.ln([[26+i*13,13+i*i*1.4],[32+i*13,20+i*i*1.5]],LB,1.4);
   D.sp('M-22 -28Q-14 -40 -6 -30Q0 -18 8 -8Q28 -6 34 14Q32 30 16 30Q-4 28 -8 8Q-10 -10 -14 -20L-28 -20Z',BL,p.k,1.6);D.sp('M2 4Q20 0 27 14Q18 24 6 18Z',TE,p.k,1);D.ln('M6 8Q15 6 21 14',LB,1.6);D.ln('M5 14Q12 13 16 18',LB,1.4);D.ln('M-9 -20Q-6 -8 0 0',LB,2);D.ci(-14,-29,2.4,CR,p.k,.8);D.pg([[-22,-28],[-31,-22],[-21,-23]],OR,p.k,.8);
   for(const[a,b]of[[-20,-46],[-13,-49],[-6,-47]]){D.ln([[-12,-34],[a,b]],p.k,1.2);D.ci(a,b,2.2,OR,p.k,.7)}for(const a of[8,18]){D.ln([[a,29],[a-2,43]],OR,2.2,p.k);D.ln([[a-8,44],[a+4,44]],OR,2,p.k)}});
  // the branch it holds to: a garland of blossoms over the dome
  const ga=[[0,-34],[21,-32],[42,-27],[62,-18],[80,-5]].map(([a,b])=>[X(a),b*ky-8]);D.ln(ga,GR,2,p.k);ga.forEach(([a,b],i)=>{leafs(a,b,-1.1,14);leafs(a,b,1.3,13)});ga.forEach(([a,b],i)=>fl(a,b,i%2?8.5:10,[1,2,0,3,1][i]));
  {const gb=[[0,-84],[22,-80],[43,-71],[62,-58]].map(([a,b])=>[X(a),b*ky]);D.ln(gb,GR,2,p.k);gb.forEach(([a,b])=>{leafs(a,b,-1.1,13);leafs(a,b,1.4,12)});gb.forEach(([a,b],i)=>fl(a,b,i%2?9.5:8,[0,2,1,3][i]))}
  for(const[a,b,c,e]of[[196,44,0,1],[262,-10,2,3],[284,34,1,0]]){const u=X(a),v=b*ky;tw(u,v+30,u-1,v);tw(u,v+22,u+15,v+7);tw(u,v+24,u-13,v+9);for(const t of[-2.5,-.6,-2,-1.1])leafs(u,v+24,t,11);fl(u,v-2,8.5,c);fl(u+16,v+6,6.5,e);fl(u-14,v+8,6.5,e)}
  // sprays in the upper corner and at the top
  const cx=X(286);for(const[a,b,c,r]of[[cx-6,-sy+16,0,10],[cx-34,-sy+20,1,8.5],[cx-10,-sy+44,2,8.5],[cx-62,-sy+16,2,7.5],[cx-2,-sy+72,1,8],[cx-28,-sy+56,3,7]]){tw(cx+10,-sy+2,a,b);leafs(a+4,b+4,2.4,12);leafs(a-4,b+2,.8,11);fl(a,b,r,c)}
  for(const[a,b,c,r]of[[0,-sy+20,0,10.5],[X(26),-sy+30,2,7.5],[X(48),-sy+18,1,7]]){tw(0,-sy+4,a,b);leafs(a,b,.5,13);leafs(a,b,2.4,12);fl(a,b,r,c)}
  // the mosque: a brick dome, a red front with small windows, a minaret
  D.at(0,by,1,1,0,D=>{D.pg([[0,-66],[62,-66],[62,-2],[0,-2]],RD,p.k,1.6);for(let i=0;i<2;i++)for(const y of[-54,-28]){const a=18+i*24;D.sp('M'+a+' '+(y+20)+'V'+(y+6)+'Q'+(a+7.5)+' '+(y-5)+' '+(a+15)+' '+(y+6)+'V'+(y+20)+'Z',i^(y>-40)?BL:CR,p.k,1.2);D.fl(a+7.5,y+11,4,4,i^(y>-40)?CR:RD,CR,OR,p.k)}
   D.sp('M-12 -2V-34Q0 -52 12 -34V-2Z',DR,OR,2);D.sp('M-6 -2V-28Q0 -38 6 -28V-2Z',p.d);D.ln([[0,-60],[62,-60]],CR,2.4);D.ln([[0,-57],[62,-57]],OR,1.6);
   D.pg([[0,-80],[44,-80],[44,-67],[0,-67]],TE,p.k,1.4);for(let i=0;i<5;i++)D.pg([[i*10,-77],[i*10+4,-73.5],[i*10,-70],[i*10-4,-73.5]],CR);
   D.x.save();const P=new Path2D('M-44 -81Q-56 -108 -36 -132Q-16 -148 0 -162Q16 -148 36 -132Q56 -108 44 -81Z');D.sp('M-44 -81Q-56 -108 -36 -132Q-16 -148 0 -162Q16 -148 36 -132Q56 -108 44 -81Z',BR,p.k,1.8);D.x.clip(P);for(let y=0;y<9;y++)for(let i=-6;i<7;i++){const a=(i+(y%2)*.5)*11;D.ln([[a-4,-86-y*9],[a+4,-86-y*9]],y%3==2?OR:CR,2.2)}D.x.restore();
   D.ln([[0,-163],[0,-174]],p.k,2.4);D.ci(0,-170,2.6,OR,p.k);
   D.at(76,0,1,1,0,D=>{D.pg([[-9,-2],[-7,-120],[7,-120],[9,-2]],BR,p.k,1.5);for(let i=0;i<14;i++)D.ln([[-6,-9-i*8],[6,-5-i*8]],i%3?CR:TE,2);D.pg([[-12,-120],[12,-120],[10,-129],[-10,-129]],RD,p.k,1.3);D.pg([[-6,-129],[6,-129],[6,-142],[-6,-142]],CR,p.k,1.2);D.ln([[0,-131],[0,-140]],BL,2.4);D.sp('M-7 -142Q-8 -152 0 -160Q8 -152 7 -142Z',TE,p.k,1.3)})})});yield;
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)for(const e of[1,-1])lay(R,H,-FA+hw*(2*i+1),-FB+hh*(2*j+1),e,1);yield;
 R.m2=1;R.one=n%2?0:0;R.scatter(1,{seed:4,gap:5,n:2200,l:[{s:M.bud,P:[F(RD,OR,CR,GR),F(BL,LB,OR,GR)]},{s:M.r3,sym:1,P:[F(OR,DR,CR),F(BL,LB,RD)]}]});R.scatter(1,{seed:6,gap:4,n:2200,l:[{s:M.dot,sym:1,P:[F(BR,p.t),F(GR,OR)]},{s:M.dia,sym:1,P:[F(BR,CR,RD)]}]});
 yield;R.done(.025);yield}
/* Raviz, fifth rug: a small person in a red speckled dress beside a tall-necked peacock, on the shoulder of the foot tray.
   n dark blue, r red, g green, o orange, i ivory, k outline; 0,0 is where the neck meets the back, y down; q shortens the neck */
const ravMan=S('........nnnn/.......ngggg/.......nggrg/.......ngooo/.......noooo/.......nokoo/.......noooo/.......ngorr/........nnoo/.........nrr/.........ngr/.......nnrrr/......nrrrrr/.....nnrrrgr/....nnnrgrrr/...nn.nrrrrr/...nn.nrrrgr/..nn.nrgrrrr/..nn.nrrrrrr/.nn..nrrrgrr/.nn.nrrrrrrr/nnn.nrgrrrgr/nnn.nrrrrrrr/....nrrrgrrr/...nrrrrrrrr/...nrrgrrrgr/...nrrrrrrrr/...nrrrrgrrr/...nrgrrrrrr/...nrrrrrrgr/...nnnnnnnnn/.......nn.../.......nn.../.......nn.../.......nn.../.....nnnn...','h');
const ravPair=q=>{const m=new Map(),s=(x,y,c)=>m.set(x+','+y,[x,y,c]),T0=-36+q,sp=(S0,cx,y0,L)=>{for(let j=0,n=0;j<S0.h;j++)for(let i=0;i<S0.w;i++,n++)if(S0.d[n])s(cx+i-(S0.w>>1),y0+j,L?L[S0.d[n]]:S0.d[n])};
 // in a narrow field: the person above a small peacock, or, at the very least, the person alone
 if(q<0){sp(ravMan,11,-24);if(q==-1)sp(ol(M.peacock),11,14,{'#':'k',a:'n',b:'i',c:'t',d:'o',e:'i'});return[...m.values()]}
 for(let y=0;y<29;y++){const e=3+floor(floor(y/2)*1.5);for(let x=2;x<=e+2;x++)s(x,y,x>e?'n':mod(y,4)==2&&mod(x+(y>>2)*2,5)<3?'g':'r')}
 for(let y=29;y<39;y++){const z=max(0,y-35),l=-2+z*2,r=26-z*2;for(let x=l;x<=r;x++)s(x,y,x==l||x==r||y==38?'n':y<31||y>34?'o':mod(x+(y>32?1:0),6)<3?'r':'n')}
 for(const x of[8,16])for(let y=39;y<43;y++)for(let i=y==42?-3:0;i<2;i++)s(x+i,y,'n');
 for(let y=T0+4;y<29;y++)for(let x=-2;x<3;x++)s(x,y,abs(x)==2?'n':x==0&&mod(y,4)==0?'r':'o');
 ['...n.n.n.','....n.n..','...nnnnn.','.nnooooon','noooknoon','.nnooooon'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!='.')s(i-6,T0-1+j,c)}));
 sp(ravMan,22,-25);return[...m.values()]};
/* the free places are read before the small filling is thrown; the pair is laid after it, and only what stands in its way is taken out, whole */
const ravFree=(R,ct,X)=>ct.map(c=>{const w=X+1,h=floor(R.FB)+1,F0=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)F0[y*w+x]=R.at(c-x,y)>=0&&R.free(c-x,y,0,0,1,2)?1:0;return{c,w,h,F0}});
const ravLay=(R,L,x0,p,BE)=>{const D={n:p.d,r:p.a,g:p.s,o:p.c,i:p.i,k:p.k,t:p.b},G=ci(p.g);for(const{c,w,h,F0}of L)for(const q of[0,4,8,11,-1,-2]){const P=ravPair(q);let best=1e9,A=0,B=0;
  for(let b=20;b<h-11;b++)for(let a=-w;a<=-11;a++){let t=abs(a+11+x0)*1.2+(h-b);if(t>=best)continue;let ok=1;for(const[x,y]of P){const X=-(a+x),Y=b+y;if(X<0||X>=w||Y<0||Y>=h||!F0[Y*w+X]){ok=0;break}}if(!ok)continue;for(const[x,y]of P)if(BE[R.at(c+a+x,b+y)]!=G)t+=.2;if(t<best){best=t;A=a;B=b}}
  if(best==1e9)continue;for(const[x,y]of P)for(let i=-2;i<3;i++)for(let j=-2;j<3;j++){const a=c+A+x+i,b=B+y+j,k=R.at(a,b);if(k>=0&&R.C[k]!=G&&F0[min(h-1,max(0,b))*w+min(w-1,max(0,c-a))])wipe(R,a,a,b,b,p.g)}
  for(const[x,y,k]of P)R.set(c+A+x,B+y,D[k],1);break}};
/* Raviz: the shorter cypress on its tray, two goats above it, lions, peacocks and a crowd of beasts */
function*rav4(g,w,h,p,o){const R=loom(g,w,h,p,o,1,1);R.paint(()=>p.g);
 const RD=p.a,NV=p.d,GO=p.t2,GR=p.s,CR=p.i,OR=p.c,BR='#8C5A2A',TQ=p.b,pal=[p.k,RD,NV,GO,GR,CR,OR,BR,TQ,p.g],sq9=ol(mk(8,8,(x,y)=>{const m=abs(x)+abs(y);return m>8?0:m>6?'a':m>5?'k':m>3?'b':m>2?'k':'c'}));
 // sevens and eights on both sides of the red stripe with its large and small apple flowers
 const hh7=(c,e)=>({w:9,g:p.i,f:(s,t)=>{const e1=tri(s,12)*6+1,d=t-e1;return abs(d)<1.1?c:t<e1-1&&tri(s,12)>.86&&t<3?e:t>e1+1&&tri(s,12)<.14&&t>5?e:0}}),apl=ol(S('...aa..../..aaaa.../.aabbaa../aabccbaaa/aabccbaa./.aabbaa../..aaaaa../...aa.aa.'));
 R.frame([ln(p.k,2),hh7(RD,NV),ln(p.k),{w:21,g:RD,p:19,f:(s,t,P)=>t==1||t==19?p.k:0,sp:[[sq9,F(CR,NV,GO)],[apl,F(NV,GR,CR)],[ol(M.r5),F(GO,CR,NV)],[apl,F(GR,NV,CR)]],co:[sq9,F(GO,NV,CR)]},ln(p.k),hh7(NV,RD),ln(p.k),ln(RD,2),ln(p.k)]);yield;
 const{FA,FB}=R,s=min(FB/190,FA/105),m=max(1,round(FB/(190*s))),n=max(1,round(FA/(128*s))),hw=FA/n,hh=FB/m,sx=hw/s,sy=hh/s,kx=sx/127,ky=sy/190;
 const goat=(D,x,y,k,c,e,sp)=>D.at(x,y,k,k,0,D=>{D.ln('M-9 -21Q-2 -38 16 -33Q24 -30 25 -23',GO,2.8,p.k);D.ln('M-6 -20Q2 -31 14 -27Q19 -25 20 -19',OR,2.4,p.k);D.pg([[-12,-10],[-11,-16],[-19,-15],[-21,-18],[-12,-24],[-6,-22],[-3,-13],[5,-7],[14,1],[17,5],[21,1],[22,3],[17,10],[14,13],[16,22],[12,22],[9,14],[5,12],[7,22],[3,22],[0,10],[-7,4],[-13,9],[-20,8],[-20,5],[-14,4],[-10,-1],[-17,-3],[-22,1],[-24,-2],[-18,-7]],c,p.k,1.2);D.ci(-13,-19,1.4,CR);for(const[a,b]of[[-6,-9],[-1,-3],[5,2],[11,7],[2,5],[-5,0]])D.ci(a,b,1.6,sp);D.ln([[-9,-14],[-5,-14]],e,2)});
 const pea=(D,x,y,k,c,e)=>D.at(x,y,k,k,0,D=>{D.sp('M4 6Q20 6 40 -34L50 -28Q48 6 26 20Q12 26 2 18Z',c,p.k,1.3);for(const[a,b]of[[20,10],[27,1],[33,-10],[39,-20],[26,12],[34,2],[41,-9],[45,-20]])D.pg([[a,b-2.6],[a+2.6,b],[a,b+2.6],[a-2.6,b]],e,NV,.6);D.sp('M-22 -26L-15 -30Q-7 -28 -8 -16Q-8 -2 6 4Q16 10 8 20Q-4 24 -12 12Q-16 0 -14 -18Z',c==NV?RD:NV,p.k,1.3);D.sp('M-7 6Q2 4 7 12Q0 18 -6 13Z',GO,p.k,.8);D.ci(-13,-24,1.5,CR);for(const a of[-19,-14,-9])D.ln([[-13,-29],[a,-36]],GR,1.6);for(const a of[-2,4])D.ln([[a,20],[a,29],[a-4,29]],OR,1.8)});
 const H=pic(0,-hh,hw,hh,pal,D=>{D.x.scale(s,s);const X=a=>a*kx,Y=b=>b*ky,b0=sy-1;
  // the bands that run along both sides of the tree and give way to it
  const bd=[[44,-166],[44,-36],[66,-8],[66,52],[46,80],[46,190]].map(([a,b])=>[X(a),Y(b)]);D.ln(bd,p.k,9);D.ln(bd,NV,7);D.ln(bd,RD,3);for(let i=0;i<11;i++)for(const e of[-1,1]){const b=Y(-150+i*11);D.ln([[X(44),b],[X(44)+e*8,b-5]],RD,1.4)}D.at(X(44),Y(-172),1,1,0,D=>{D.pg([[-15,-14],[-5,-8],[0,-13],[5,-8],[15,-14],[8,3],[-8,3]],RD,p.k);D.ln([[-9,-7],[0,-2],[9,-7]],GO,1.8)});
  // the tray: a stepped triangle, its lattice filled with birds and little flowers
  {const y0=Y(132),st0=[[0,y0],[18,y0]];for(let i=1;i<6;i++){const a=18+i*5.2*kx,b=y0+(b0-y0)*i/6;st0.push([a-5.2*kx,b],[a,b])}st0.push([18+26*kx,b0],[0,b0]);D.pg(st0,RD,GO,3);D.x.save();const P=new Path2D();st0.forEach(([a,b],i)=>i?P.lineTo(a,b):P.moveTo(a,b));P.closePath();D.x.clip(P);for(let i=-3;i<9;i++)for(const e of[1,-1])D.ln([[i*22,b0],[i*22+e*70,b0-70]],p.k,2.6);for(let j=0;j<4;j++)for(let i=0;i<4;i++){const a=(i+(j%2?0:.5))*22,b=b0-j*11-1;if(j%2)D.fl(a,b,4.2,4,CR,GO,NV,p.k);else D.pg([[a-6,b],[a-1,b-1],[a+2,b-5],[a+5,b-4],[a+3,b+2],[a-2,b+4]],[GO,CR][i%2],p.k,.8)}D.x.restore()}
  // the red double leaf between tray and tree
  D.pg([[0,Y(100)],[8,Y(108)],[22,Y(106)],[13,Y(116)],[20,Y(125)],[6,Y(123)],[0,Y(131)]],RD,p.k,1.2);D.ci(0,Y(115),3,GO,p.k);
  // the shorter cypress, dark blue in a red rim, with its own small tree and beasts
  const cy=[[0,-91],[9,-72],[26,-36],[40,0],[48,28],[48,40],[38,60],[18,84],[0,103]].map(([a,b])=>[a*min(kx,1.12),Y(b)]);D.ln(cy,p.k,12);D.ln(cy,GO,9);D.ln(cy,RD,6);D.pg([[0,Y(-91)],...cy,[0,Y(103)]],NV);D.ln(cy,RD,5);
  D.ln([[0,Y(-66)],[0,Y(76)]],RD,3.4);for(let i=0;i<9;i++){const b=Y(-56+i*10.5),l=5+i*2.6;D.ln([[0,b],[l,b-5]],i%2?GO:RD,1.7);D.ci(l+1,b-7,2,i%3?RD:CR)}for(let i=0;i<5;i++)D.ln([[0,Y(48+i*6)],[5,Y(45+i*6)]],CR,1.4);
  D.at(29,Y(18),.52,.52,0,D=>{D.pg([[-20,-8],[-9,-12],[-4,-4],[18,2],[34,-14],[36,-4],[18,14],[-4,14],[-13,4],[-14,-4]],CR,RD,1)});
  D.at(27,Y(46),.78,.78,0,D=>{D.pg([[-18,-16],[-9,-20],[-4,-18],[-5,-8],[14,-7],[17,-12],[20,-10],[17,0],[17,18],[12,18],[11,4],[-2,4],[-3,18],[-8,18],[-9,2],[-16,8],[-21,6],[-14,-4],[-13,-10],[-19,-11]],RD,GO,1);D.ci(-11,-15,1.6,CR);for(const a of[-2,4,10])D.ci(a,-2,1.5,GO)});D.at(13,Y(79),.5,.5,0,D=>D.pg([[-16,-6],[-8,-10],[-6,-4],[12,-4],[16,-9],[14,2],[14,10],[9,10],[8,3],[-4,3],[-5,10],[-10,10],[-10,0]],OR));D.ln([[0,Y(76)],[24,Y(72)]],RD,2.4);
  // the vase above it with red flowers
  D.at(0,Y(-122),1,1,0,D=>{for(const t of[0,.45,.9]){D.ln([[0,-12],[sin(t)*24,-12-cos(t)*22]],GR,2,p.k);D.ln([[sin(t)*15,-12-cos(t)*14],[sin(t)*25,-12-cos(t)*23]],[OR,RD,RD][round(t/.45)],4.4,p.k)}D.sp('M-13 -14L13 -14L8 -8Q17 3 9 14L4 22L-4 22L-9 14Q-17 3 -8 -8Z',GR,p.k,1.3);D.ln([[-9,-1],[9,-1]],GO,1.8);D.ln([[-9,6],[9,6]],RD,1.8)});
  // the two goats that stand above the tree
  goat(D,24,Y(-157),1.02,NV,RD,GO);
  // the lion of the upper corner, shaggy, on its hind legs
  D.at(X(93),Y(-140),min(1.05,kx),1.05,0,D=>{D.ln('M12 18Q26 24 27 4Q26 -6 29 -16',BR,4,p.k);D.pg([[24,-14],[34,-14],[32,-26],[28,-22],[25,-27]],OR,p.k);D.pg([[-9,-14],[-16,-6],[-27,-2],[-29,4],[-20,6],[-13,4],[-14,14],[-20,26],[-24,38],[-15,40],[-10,30],[-4,20],[4,22],[6,38],[2,42],[14,42],[15,26],[17,10],[14,-10],[8,-16]],GO,p.k,1.4);for(let j=0;j<8;j++)for(let i=0;i<4;i++)D.ln([[-9+i*6+(j%2)*3,-8+j*4.4],[-6+i*6+(j%2)*3,-6+j*4.4]],BR,1.5);
   const q=[];for(let i=0;i<28;i++){const t=i*TAU/28,r=i%2?13:18.5;q.push([-2+cos(t)*r,-26+sin(t)*r*.94])}D.pg(q,OR,p.k,1.2);for(let i=0;i<14;i++){const t=(i+.5)*TAU/14;D.ln([[-2+cos(t)*9,-26+sin(t)*9],[-2+cos(t)*14,-26+sin(t)*13]],BR,1.6)}D.pg([[-10,-32],[-6,-35],[2,-35],[6,-32],[5,-24],[1,-17],[-5,-17],[-9,-24]],GO,p.k,.9);D.ln([[-8,-30],[-4,-30]],p.k,1.8);D.ln([[0,-30],[4,-30]],p.k,1.8);D.ln([[-2,-31],[-2,-22]],BR,2.2);D.pg([[-5,-22],[1,-22],[-2,-19]],p.k)});
  // a peacock, a red deer, a horse
  pea(D,X(83),Y(-52),min(.86,.8*kx),NV,GO);
  D.at(X(98),Y(0),1,1,0,D=>{D.ln([[-14,-15],[-20,-27],[-26,-29]],RD,2,p.k);D.ln([[-13,-15],[-8,-29],[-13,-33]],RD,2,p.k);D.ln([[-18,-23],[-13,-25]],RD,1.6);D.pg([[-25,-10],[-15,-17],[-9,-15],[-7,-6],[16,-6],[22,-11],[21,-3],[18,3],[18,18],[13,18],[12,6],[-3,6],[-4,18],[-9,18],[-11,3],[-15,-8],[-24,-7]],RD,p.k,1.2);D.ci(-16,-12,1.5,CR);for(let i=0;i<4;i++)D.pg([[-5+i*5.5,-3],[-3+i*5.5,0],[-5+i*5.5,3],[-7+i*5.5,0]],i%2?GO:NV)});
  D.at(X(95),Y(48),.9,.9,0,D=>{D.pg([[-24,-9],[-15,-19],[-10,-18],[-6,-7],[16,-7],[21,-2],[23,10],[20,10],[17,3],[17,18],[12,18],[11,5],[-4,5],[-5,18],[-10,18],[-11,2],[-14,-7],[-22,-5]],NV,p.k,1.2);for(let i=0;i<4;i++)D.ln([[-14+i*2.6,-18+i*3],[-10+i*2.6,-19+i*3]],GO,1.8);D.pg([[-3,-7],[9,-7],[8,1],[-2,1]],RD,GO,1);D.ci(-16,-13,1.4,CR)});
  // the great goat below, and the vase beside the tray
  goat(D,X(88),Y(100),1.22,RD,NV,GO);
  D.at(X(92),b0-3,min(1.05,kx),1,0,D=>{for(const[a,c]of[[-1,RD],[-.55,GO],[0,OR],[.55,GO],[1,RD]]){D.ln([[0,-22],[sin(a)*24,-26-cos(a)*18]],GR,2,p.k);D.fl(sin(a)*25,-28-cos(a)*18,5,6,c,CR,NV,p.k)}D.pg([[-24,-27],[-14,-23],[14,-23],[24,-27],[17,-13],[9,-7],[9,-3],[13,0],[-13,0],[-9,-3],[-9,-7],[-17,-13]],GR,p.k,1.4);D.ln([[-13,-17],[13,-17]],RD,2.4);D.pg([[0,-15],[5,-11],[0,-7],[-5,-11]],GO,p.k,.8)})});yield;
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)for(const e of[1,-1])lay(R,H,-FA+hw*(2*i+1),-FB+hh*(2*j+1),e,1);yield;
 // the crowd: beasts, birds and butterflies in every free place, in facing pairs
 R.m2=1;const an=L=>L.map(c=>({a:c,b:c==GO?RD:GO,c:c==RD?NV:RD,d:OR,e:CR})),C4=[RD,NV,GR,BR];R.scatter(1,{seed:3,gap:2,n:2600,turn:1,l:[M.goat,M.deer,M.lion,M.ibex,M.peacock].map(q=>({s:ol(q),up:1,P:an(C4)}))});yield;R.scatter(1,{seed:5,gap:2,n:3200,l:[{s:ol(M.bird),up:1,P:an(C4)},{s:ol(M.bfly),sym:1,P:[F(NV,GO,RD),F(GR,RD,GO),F(RD,NV,CR)]},{s:ol(M.goat),up:1,P:an(C4)}]});yield;
 R.scatter(1,{seed:8,gap:1,n:3500,l:[{s:M.dia,sym:1,P:[F(RD,NV,GO),F(NV,RD,GO)]},{s:M.r3,sym:1,P:[F(RD,OR,NV)]},{s:M.dot,sym:1,P:[F(NV,RD),F(RD,GO)]}]});
 yield;R.done(.02);yield}
/* Ilam: the city rug with four vases and a small medallion */
function*ila4(g,w,h,p,o){const{cx,cy}=o,vert=h>w*1.1,m=vert?24:h<330?34:42,B=9+m+11,X=max(cx,w-cx),Y=max(cy,h-cy),FX=X-B,FY=Y-B,FA=vert?FY:FX,FB=vert?FX:FY,q=min(1.15,max(.5,FB/165)),dn=p.d;
 g.fillStyle=p.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,p,3,.5);yield;
 const A=min(FA*.29,190),H=FB*.36,a2=A*1.1+FA*.055+27*q;
 // the sprays that rise from the vases: [from, bend, to]
 const Z=[[[FA-44*q,3*q],[FA-66*q,FB*.62],[FA*.56,FB*.7],8],[[FA-46*q,2*q],[FA*.72,FB*.36],[FA*.5,FB*.34],6],[[FA-42*q,4*q],[FA-36*q,FB*.4],[FA-34*q,FB*.58],5],[[3*q,FB-44*q],[FA*.12,FB*.6],[FA*.33,FB*.5],6],[[4*q,FB-42*q],[FA*.2,FB*.86],[FA*.4,FB*.8],6]],
  at=([P,Q,S],t)=>{const u=1-t;return[u*u*P[0]+2*u*t*Q[0]+t*t*S[0],u*u*P[1]+2*u*t*Q[1]+t*t*S[1],atan2(2*u*(Q[1]-P[1])+2*t*(S[1]-Q[1]),2*u*(Q[0]-P[0])+2*t*(S[0]-Q[0]))]};
 // small loose sprigs in what the sprays leave free; the cream ground stays open
 const SG=[],r0=rng(12),near=[];for(const z of Z)for(let i=0;i<=14;i++){const e=at(z,i/14);near.push([e[0],e[1],15*q])}for(let i=0;i<=10;i++){const t=i*PI/20;near.push([cos(t)*A,sin(t)*H,28*q])}near.push([a2,0,42*q],[FA-25*q,0,36*q],[0,FB-25*q,36*q],[FA-22*q,FB-22*q,44*q]);for(let i=0;i<700;i++){const x=r0()*FA,y=r0()*FB,d=11*q;if(x<d||y<d||x>FA-d||y>FB-d||(x/A)**2+(y/H)**2<1.3||near.some(e=>hypot(e[0]-x,e[1]-y)<e[2]+d))continue;near.push([x,y,13*q]);SG.push([x,y,r0()*TAU,floor(r0()*5)])}
 g.save();g.translate(cx,cy);if(vert)g.transform(0,1,1,0,0,0);
 const roses=[{...p,a:p.c,b:p.a,c:T(p.c,.07)},{...p,a:p.b,b:p.i,c:dn},{...p,a:p.t2,b:p.a,c:T(p.t2,.1)},{...p,a:dn,b:p.c,c:p.b},{...p,a:'#9DB0CF',b:dn,c:p.b}];
 for(const sx of[1,-1])for(const sy of[1,-1]){g.save();g.scale(sx,sy);
  // corners: light split leaves in blue and salmon, not closed
  for(const[l,r,b,c,x,y]of[[52,PI+.15,1.5,p.b,8,14],[52,PI*1.5-.15,-1.5,p.b,14,8],[36,PI+.55,1.3,p.c,10,12],[36,PI*1.5-.55,-1.3,p.c,12,10],[40,PI*1.25,.7,'#9DB0CF',12,12],[24,PI*1.25,-.9,p.a,14,14]])leaf(g,FA-x*q,FB-y*q,l*q,r,b,p,c);rosette(g,FA-13*q,FB-13*q,8*q,8,roses[0],.4,0);
  for(const[x,y,t,c]of SG){for(const e of[-.75,0,.75]){const X1=x+cos(t+e)*9*q,Y1=y+sin(t+e)*9*q;g.beginPath();g.moveTo(x-cos(t)*7*q,y-sin(t)*7*q);g.lineTo(X1,Y1);g.strokeStyle=p.s;g.lineWidth=1.1*q;g.stroke();rosette(g,X1,Y1,(e?3.4:4.6)*q,e?6:8,roses[(c+(e?2:0))%5],t,e?1:0)}leaf(g,x-cos(t)*5*q,y-sin(t)*5*q,9*q,t+1.3,.7,p,p.s);leaf(g,x-cos(t)*5*q,y-sin(t)*5*q,9*q,t-1.3,-.7,p,p.b)}
  Z.forEach((z,k)=>{g.beginPath();g.moveTo(...z[0]);g.quadraticCurveTo(...z[1],...z[2]);for(const[c,l]of[[p.k,2.6*q],[p.s,1.5*q]]){g.strokeStyle=c;g.lineWidth=l;g.stroke()}const N=z[3];
   for(let i=0;i<N*2;i++){const[x,y,t]=at(z,(i+.8)/(N*2)),e=i%2?1:-1;leaf(g,x,y,(i%3==1?20:14)*q,t+e*.75,-e*.9,p,[p.s,'#5E8A86',p.s,p.b][i%4])}
   for(let i=1;i<=N;i++){const[x,y,t]=at(z,i/N),e=i%2?1:-1,d=i==N?0:8*q,r=(i==N?12.5:[7.5,9.5,6.5,8.5][(i+k)%4])*q;rosette(g,x-sin(t)*e*d,y+cos(t)*e*d,r,r>8?10:8,roses[(i*2+k)%5],t,(i+k)%3==0?0:i%2?4:2);if(i<N)rosette(g,x+sin(t)*e*9*q,y-cos(t)*e*9*q,3.8*q,6,roses[(i+k+1)%5],t,1)}});g.restore();yield}
 // the vases, foot towards the border
 const vase=(x,y,r)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(q,q);for(const e of[1,-1]){leaf(g,2,e*9,24,-e*.35+(e<0?.0:0),e*1.2,p,p.b);leaf(g,16,e*7,20,e*.9,-e*.9,p,p.s);leaf(g,40,0,17,e*.7,e*.8,p,p.s)}const P=new Path2D('M1 -10L5 -10Q9 -4 12 -5Q18 -17 28 -13Q34 -9 37 -5L44 -10L45 10L37 5Q34 9 28 13Q18 17 12 5Q9 4 5 10L1 10Z');g.lineWidth=2.2;g.strokeStyle=p.k;g.stroke(P);g.fillStyle=p.b;g.fill(P);g.save();g.clip(P);g.fillStyle=dn;g.fillRect(0,-20,4,40);g.fillRect(12,-20,3,40);g.fillStyle='#8E6E9E';g.fillRect(18,-20,9,40);g.fillStyle=p.i;g.fillRect(17,-20,1,40);g.fillRect(27,-20,1,40);g.fillStyle=p.c;g.fillRect(41,-20,2,40);for(const y of[-9,-3,3,9])dot(g,22.5,y,1.7,p.t2);g.fillStyle='#8FA5D0';g.fillRect(12,-2.4,26,1.4);g.restore();
  for(const[a,b,c,k]of[[50,0,10,0],[47,-11,8,2],[47,11,8,2],[58,-8,6.5,1],[58,8,6.5,1],[62,0,6,3]])rosette(g,a,b,c,c>7?10:8,roses[k],0,k==2?0:4);g.restore()};
 for(const e of[1,-1]){vase(e*(FA-9*q),0,e>0?PI:0);vase(0,e*(FB-9*q),e>0?-PI/2:PI/2)}yield;
 // the small medallion and its shields, each in a wreath
 const sc=(a,b,n,d)=>polar(1,t=>1).map((_,i,L)=>{const t=i*TAU/L.length,r=1-d+d*abs(cos(t*n/2))**.55,k=1+.1*max(0,abs(cos(t))-.86)/.14;return[cos(t)*a*r*k,sin(t)*b*r]}),mp={...p,g:p.a,t:T(p.a,.05),u:T(p.a,-.05),a:p.i,b:'#8FA5D0',c:p.c,d:dn,s:p.t2,t2:'#7E93B8'};
 const med=(x0,a,b,n)=>{g.save();g.translate(x0,0);const O=sc(a,b,n,.1),W1=sc(a+8*q,b+8*q,n,.08);along(W1,15*q,(x,y,t,i)=>{leaf(g,x,y,12*q,t-PI/2+.7,.7,p,p.s);leaf(g,x,y,12*q,t-PI/2-.7,-.7,p,p.s)});along(W1,15*q,(x,y,t,i)=>rosette(g,x,y,(i%2?5:6.2)*q,8,roses[i%2?1:i%4?2:0],t,i%2?1:0));trace(g,O);ink(g,p.a,p.k,3);bands(g,O,[[3.4*q,p.k],[2.2*q,p.i]]);g.save();trace(g,O);g.clip();under(g,-a,-b,2*a,2*b,mp,4,.9);
  if(n>8){for(const e of[1,-1]){for(const s of[1,-1]){leaf(g,e*a*.2,s*b*.12,a*.42,e>0?s*.5:PI-s*.5,-s*e*1,mp,p.b);leaf(g,e*a*.12,s*b*.3,a*.34,e>0?s*.95:PI-s*.95,s*e*.8,mp,p.t2);palmette(g,e*a*.4,s*b*.42,11*q,e>0?s*.5:PI-s*.5,mp,0);rosette(g,e*a*.2,s*b*.68,5.5*q,8,mp,0,2);rosette(g,e*a*.66,s*b*.28,5*q,8,mp,0,1)}palmette(g,e*a*.68,0,14*q,e>0?0:PI,mp,0);palmette(g,0,e*b*.62,10*q,e*PI/2,mp,0)}
   const I=sc(a*.3,b*.34,8,.14);bands(g,I,[[5*q,p.k],[3.6*q,p.i],[1.6*q,p.c]]);trace(g,I);g.fillStyle=dn;g.fill();rosette(g,0,0,b*.21,10,{...p,a:p.b,b:p.t2,c:p.c},0,0);for(const e of[1,-1])rosette(g,e*a*.2,0,4*q,6,mp,0,0)}
  else{const e=x0>0?1:-1;palmette(g,-e*2*q,0,a*.5,e>0?0:PI,mp,0);for(const s of[1,-1]){leaf(g,-e*a*.2,s*b*.2,a*.5,s*1.1,s*.8,mp,p.b);rosette(g,-e*a*.5,s*b*.35,3.6*q,6,mp,0,1)}}g.restore();g.restore()};
 med(0,A,H,16);yield;for(const e of[1,-1])med(e*a2,FA*.055+8*q,FB*.14,8);g.restore();yield;
 // the red border: bouquets in the middle of every side, also near the corners, blue fleurons that push over the edge
 const bp={...p,g:p.a,t:T(p.a,.05),u:T(p.a,-.05),a:p.c,b:'#8FA5D0',c:p.t2,d:dn,s:'#9A8A5C',t2:'#7E93B8'},gp={...p,g:dn,a:p.t2,b:dn,c:p.c,d:dn};
 const B2=[{...p,a:p.i,b:p.c,c:p.c},{...p,a:'#E2A9A2',b:p.a,c:'#E2A9A2'}],bq=(g,x,y,k,fr)=>{g.save();g.translate(x,y);g.scale(k,k);for(const e of[1,-1]){leaf(g,e*3,8,20,PI/2-e*.75,e*1,p,p.b);leaf(g,e*2,-10,19,-PI/2+e*.7,-e*1,p,p.b);leaf(g,e*8,0,20,e>0?.5:PI-.5,e*.9,p,p.s);leaf(g,e*8,-2,20,e>0?-.5:PI+.5,-e*.9,p,p.s);leaf(g,e*10,0,17,e>0?0:PI,.3,p,'#7E93B8')}if(fr){const P=new Path2D('M0 25Q-9 19 -7 11L7 11Q9 19 0 25Z');g.strokeStyle=p.k;g.lineWidth=2;g.stroke(P);g.fillStyle=p.b;g.fill(P);dot(g,0,16,2,p.t2)}
  for(const[a,b,r,i]of[[-11,-6,8,6],[11,-6,8,6],[-10,8,7,2],[10,8,7,2],[0,-13,7,1],[-20,2,5,4],[20,2,5,4],[0,13,6,6],[0,0,10.5,5]])rosette(g,a,b,r,r>7?10:8,i>4?B2[i-5]:roses[i],0,i==5?0:i==6?2:4);g.restore()};
 yield*r2frame(g,w,h,cx,cy,B,function*(g,L){g.fillStyle=p.k;g.fillRect(0,0,L+9,B);guard(g,L,0,9,gp,3,dn);const y=9,c=y+m/2,k=m/46;g.fillStyle=p.k;g.fillRect(-9,y-.5,L+20,m+1);g.fillStyle=p.a;g.fillRect(-9,y+.4,L+20,m-.8);under(g,0,y,L+9,m,{t:bp.t,u:bp.u},5,.9);yield;
  // the small vine with blue flowers
  const nb=max(1,round((L-m)/(m*2.9))),P=(L-9-m/2)/nb,x0=9+m/2,wv=x=>c+sin((x-x0)*TAU/P*1)*m*.24;for(const s of[1,-1]){for(const[cl,l]of[[p.k,2],[s>0?bp.s:p.c,1]]){g.beginPath();for(let x=0;x<L+9;x+=1.5){const Y1=c+s*(wv(x)-c);x?g.lineTo(x,Y1):g.moveTo(x,Y1)}g.strokeStyle=cl;g.lineWidth=l;g.stroke()}for(let x=x0,i=0;x<L+9;x+=P/12,i++){const Y1=c+s*(wv(x)-c);leaf(g,x,Y1,m*.17,(i%2?1:-1)*.9*s,.8,p,[bp.s,p.s,p.t2][i%3]);if(i%2)rosette(g,x,Y1+s*(i%4==1?4:-4)*k,(i%4==1?4.6:3.6)*k,6,roses[i%4==1?1:i%8==3?0:4],0,i%4==1?2:1)}}yield;
  guard(g,L,9+m,11,gp,3,dn);for(let i=0;i<=nb;i++)bq(g,x0+i*P,c,i==nb||!i?k*1.08:k*.9,1);yield});
 // where the fleurons of the four middles reach into the field
 g.save();g.translate(cx,cy);for(const[x,y,r]of[[0,-FY,0],[0,FY,PI],[-FX,0,-PI/2],[FX,0,PI/2]]){g.save();g.translate(x,y);g.rotate(r);const P=new Path2D('M0 4Q-10 0 -11 -13L11 -13Q10 0 0 4Z');g.scale(m/46,m/46);g.strokeStyle=p.k;g.lineWidth=2;g.stroke(P);g.fillStyle=p.b;g.fill(P);for(const e of[1,-1])leaf(g,e*3,-9,14,PI/2-e*1,e,p,p.t2);dot(g,0,-6,2.4,p.i);g.restore()}g.restore();yield}
/*END*/
}
}
export default designs;
