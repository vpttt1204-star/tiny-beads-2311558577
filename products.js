/**
 * Dữ liệu sản phẩm mẫu và nhận diện hình ảnh cho Tiny Beads – Tiệm Xỏ Hạt
 */

const STORE_LOGO_DATA_URI = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAUEBAQEAwUEBAQGBQUGCA0ICAcHCBALDAkNExAUExIQEhIUFx0ZFBYcFhISGiMaHB4fISEhFBkkJyQgJh0gISD/2wBDAQUGBggHCA8ICA8gFRIVICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICD/wAARCAFAAUADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD7DJxjgdB2o3ew/IUHqPoP5UlYmguT6D8hRk+g/IUlJQA7P0/IUZPt+QpKKAFyfQfkKNx9B+VJRQAuT6D8hRn2H5CkooAXJ9B+Qoz7D8hSUUALk+g/IUZPoPyFJRQAu4+g/IUZ9h+QpKMUALuPoPyo3H0H5CkooAXPsPyoz7D8hSUUALu9h+VGT6D8hSUUALu9h+Qoz7D8hSUUALu9h+Qo3H0H5CkwfQ0EEdRigBd3sPyo3fT8qSkoAduPoPyFG72H5CkooAXPsPyFG72H5CkooAXd7D8qMn2/IUlFAC7vp+VG76fkKSkoAdk+g/IUbj6D8qSigAz7D8hTlPzDgdfSmU5fvD60AI3UfQfyopT/AEFJQAUUUUDCiiigAooooAKKKKACiiigAqnqOp6fpNobvUruO2hBxuc9T6AdSfpVp3SON5JG2ogLMT2A61wulj+2L9vE2pQiZpCfsEMgyttFnhgP7x65ralT59XsjOcuU1F8Xm4G/TvDWs3kWf8AWC3EYPuNxpT40s7c41PSdV04D+Ka1LKPxXNaru8tt5hkYtj1xVDfIBje2PTNbqlB9DNzaNLTtZ0nV03aZqMF1jqsb/MPqvUVfrh77QNKvpBNJaiG5HK3FufLkU+u4f1pYdT8RaCCbstr2nL1ZVC3UQ+nST+dTLD9YMaq9zt6KpaXqun6zYre6ZcrcQngkcFT6MOoPsakmv7C3YrcX1vEw6q8qg/lmuXld7WNrrcs0VStdV0u+maGy1K1uJV6pFKrMPwBrD1jW7u6u5NH0FwkiHbdX2Mrb/7K/wB5/wCVXGnKTsJySVzQ1PxDaafdLYQRSX+puMpZ2/LfVj0Ue5rPay8TanltT1pdIiP/AC66aA0g/wB6Ru/0qLTLOy01His+ZGO6WRm3SSE92PU1t27Eqe9dXs1DYw53I5mXwpojH942o3Djq8945JP4GoRpeqaOvn+HNWuCy/MbK8kMsUv+zk8qfeuhl4Y/WoSeK3WqsyLmhoWsw67pCX0UTQyZMc0D/ehkH3lNalcd4fb7N411S1TiK7t0uiP9sHaT+IxXY159WChOyOmEuZXEopaKyLCiiigAooooAKKKKACiiigApV++PrSUq/fH1oAD1H0H8qSlPUfQfypKBBRRRQMKSlooASloqhe6pbWRKE+ZL/cXt9fSnGLk7ITaWrL9Fc0dV1a8Yi0hKr/0zXdj8TThbeIG+YvIPrIBW/sGviaRl7VPZHR0Vzvna7a8usjqOu5Q4/Smy6vfXipb2sWyRuG2ck/T0o9hJ7NWD2q6oseKruK38K6oDOqyNbuoXPPIxWfZosWn20acKkSAY9NoqxL4a8/TrlLubLSxMNi+uO571m6Hdpe6DZXKNuBjCH2K/KR+YrppKKi1F3Mptt3aN6z+YlMbie1ZupalYWMzI03muOqQguR7cVn3l7LJJJbQuUiXhyp5c+n0qoqhRhQAPato09bshy6Ct4nbP7vQdRdf7xVFz+BNNHiW13g3NlqVh23vBvX8duad196wL4WSXJhkku9Tu3JItY5D8v1AwFHua1UUTcv3dzayyDU9A1IW96zLFNJaMAJlY4O9T3Gcg4zWy/hrQUtVt0s8sDlpSfnY+pbqc1xWoabDb6W17HaxQ3G9RCsILPJJnhQeprvLbUbe/wBPS/t7iLy3XJDOAUPcEdiKmStsNalHV9H086TPPb2sdrc2yGWCaBQjoyjIwRzUFpfaZaaZb263C28JUN5KNukYkZJY+59al17UIINDuYo5lubqeMxxQwnezEjGcDsBk1zkP2LTLO3k1C0t7mykQFL6KIMAP9sdR9acVdaiZ1Uepnb/AKHZoI/7zP8A4Vch1y+iUj7NbN9d2f51z8Onaa7w3tpGqAfMjwNhX+uOCK0aHGLBNovHWNxLT2pQdSYzux+HWpPtMU8KywSB0boRWbioYyINQUqdomBDg8AYGd1LkXQLl/Rp4l8aXUsjY8mxVSAM/efI/lXVjU7E9Z9v+8CK5PwZbQXkGqeJrhX8u+nCQ9f9VGNoPHqcmul/s3TLxS8LvxwSrdPwNcVVQc3zXN4cyWhoRyxSruikV19VOadWBNot3aN51lMZCOw+Vv8A69TWGslnFvfYR84D4xz6H0rGVHS8Hc0VTW0tDaooorA1CiimSyxwQvNM4SONSzMegA6mgCK7vLawtXuruURRL1J7nsAO59q5XUPEWozXItLRXtJX5W2iiE10R6sPuxj65NRz3F9rGsRR237u7dfMh3jK6fCePNYd5W/hHYV1GmaVZ6TamCzjILHdJK5y8rd2Zu5q7KO5O5yX2bxeB5/l6lxzt+2xF/8AvnGPwq9pHieU3P2PUzn5xEZWTy3ic9FkXtnsw4rra5Lxdp0cstpdIArz7rSVh/EpUsp/Bhx9aaaloxnW0q/fH1rM0C7kvvDenXcpzJJApY+pAwT+laa/eH1rPqAH+g/lSUp6j6CkoAKKKKBiUtFRXEy21tJO44RSfrQlfQRm6vqZtR9mtz++YfMw/gH+NRafoiCP7XqJ4PzeWxxj3Y1Bodq17fyX9z8wRs893P8Ah/hW6jtdGXzYl+z52orry2DyT7Z6V2yapLlj8znXvu7BZ99oG09EK52ruBRceo45FKUuWg2tOscufvImRj0wamJ7UlcjkbpEOLpIQEmjeUHOXXAI9OKZmSN42WzTz5Dh3X7qgep6/QVZqnfanY6aite3CxluEQfM7/RRyaE29EgaJktokuGuPmaRs/Mxzgeg9BXCTonhbxJcWtwRHpeqTGa0kPCxTH78ZPbJ5FdM2sajJGZLPQ5RH2e7kEWf+A8msnULvVNQtZLS707TJYZBhklLyD+ldNJTTv0Mp8trGf8AY7m3LK6FgWJVh3yc81XvJ4rCIS3jeUD91SMs30Ucmq1r4fvrZzs1+7hgP/LCIkqvsC5JArYtNOsrWUzRRbpz1mkO9z+J/pXoXOaxiJa6zq/3t+j2J7/8vEo/kg/WtG0060tIGgtIVtbRcmWQn5pcdSWPJ9ya2DzWNHA/i29ewt2ZNDt3xeXKnH2gj/lih9P7x/Cpc7K72GotuyLfhfThq2qjxLNHixgBi02IjAPZpse/Qe1b974W8P310bq70S0nmPJYoASffHWtiKNIokijjEcaKFVFGAoHQCn15c6spS5k7HZGKSsZdhomm6YG/s7TbayLdTEgBP41xt1pi6Rr8lkw26dqJaSAdopv4k+h6gfWvRqy9c0mLWdJls3YxucNHKOsbjlWH0P6UUqjhPmbHKKkrHn76HJBOz6Rd/2ZOTkxbd9vL77f4T9KG1HVLNSNT0KSRVHM9iwkXHrtOGFbFlcG8jksb+MR39qQlxH6Hs49j1BrRUAKAeSO/evV5jitY5a38QWV6G+wWOo3ZXqIbVmwfQnoKtWvhvXPEU27UoW0fSm4aMuDcTL3XjhAe/ert1oem3MxuBG9rcHrPayGFz9SvX8amgj1i2wsPiG7ZBwBMiSY/EjNZyc/sFR5ep2kEMVtbx29vGsUMShERRgKBwAKc6rIjJIoZWGCD3rmoJfETAmPVbaQjtPbYH5qal/4SOSwmih120FvHKdq3kDeZBn0buv4157pTTOlTizaEZtLd/s6vLg5EbP0HcDNUNQsYtStRd2y4mxnkYLexHrWsCCoYEEEZBHINROHS4WbzgsQUh1Y8exHvUxm079QlFNWMzRb0zRG1lYl4h8pPUr/APWrYrnL1JdP1s3NvCWDfN0OOeo4qeLxAu7bcWxX1KHOPwNbVKTk+aC0ZEZqPuyNyua8TX8Ua/Z5VL21un2q5UdZOcRxf8CfH4CugguILiPzIZAy9/b61yFun9reIbUPyksjalMP9hDsgU/jlqwirPXoa3vsb2g6bLYae0t42/ULtvPun9XP8I9lHA+la1FFQ3coK5PxZerGygfMLKJ7hgO8jAxxL9SWJ/Ct7UtRSwiVUjM91NxDAp5c+p9FHc9q5fSLNta1YXckgnsbWYzSTY4vLocAr/0zj6D3q4q2rEzqNHsjp2h2NgfvQQqjfXHP65q+v3h9aSlX7w+tR1AD1H0H8qSlPX8B/KkoAKKKKBhWbrbY0sjszqP60alqsdkDHGBJP6Hov1/wrOgsNS1Qia6kMcZ5BfuPZa6KVNq05aIxnO/uo0bFJYtBgW2BEkrAlh/CCeT+QrTJ5qokTW7WlrEzNHEpDHHXjjNWqzqO7KgrIKKKKzNDJ8Q397pujvcWFq9xLuCkqm/yl7vtHLY9BXNaS9i0jXlpffbLt+ZJ3bMmfQg8r9K7ogEYNcn4o06yE+nXK20Yu5LtEE6rtfAySCR16V00JpPltuZVI3V7mlbyiQFZMknuearTxFGIPSqlzqUOnvGjK8txKcRW8K7pJD7D09+lXf7O1nUYw19cJpcZ6Q2wDy493PA/AV0Sag7sxScik6nr2rNuNXsLWUQtcCSc8CCEeZI30UVvL4T0onNxHc3Z/wCni4Yg/gCBWrZaXZaepWys4LUHr5SAE/U1DxMeiL9i+rOSXRdV1s41Jn0zTD1t0P8ApFx7MR9wew5rsrO0htLWK3ggSCCJdscSDAQVOqKpyBz6mnVyTqSn8RtGKjsFFFFQUFFFFAHO+IPDp1F01HT5xZarAuI58ZV1/uSDuv6iud/tz7DKtp4htm0q5/vtloJPdJBx+Bwa9EqGa2injaORFZG6qyhlP4Gt6dZwVnqjOUFLU5WKaKdA8MqSK3IKMCD+VWEjJIGDzVh/COhMxK6VboT/AM8sx/yIpg8L29uS+n3l9p8nYxzl1/FWyDW31mLM/YvuWHP2W3CjBZqz5Nrxskih0YYZWGQR6GoZrjULS8S21kRkycQ3MQwkp9CP4W9u9QXckwntorVUae5lEKbydoz3OPTFbws1cyldOxPod8dHv00ad2bT7hsWcjHPlP8A88ifQ/w/lXXSxiWB4m4DqVNcsfCVxeRiPVtULxZBMNrH5YODkfMcn8sV1nauKs4uV4HTBO1pEEK3kbIss8ciAYOEIP8AOopUtbqU291alX52sw+8PZhVylrLm1uVynJarZXWmRSPaTPtmHlKw6gtwAfzqz4ajiN3q11G2Qsy2cftHEu0fmdxqzqnmQxWkc8u9RdCRW7lUUvg/lWJo11/ZGiaazq0tzeRG48sHk7iWbPoOep4rdtzWu5mly7HadiScAdT6Vz+peJre3if7FJEypw91McQx/Q9XPsv51jSzaz4imMdqqzQA4YklLWP8esp/StzT/DFnazR3d9IdRvE+48qgJF/uJ0X68msbJbmpj2Ol32uPJNcm4ttPnA82ab5bi8X+6B/yyi9hya7KGGK3gjt7eJYoo1CoiDAUDsKkpKlu4JC0q/eH1ptOX7w+tIYN1/AfypKU9fwFJQIKp6leCyszIMGRvlQe/rVyue1XN5rEVop4GE/E8mtaUVKWuxFSVloO0fT1lVtTvSCmSy7+h9WNazqmoQxuXkWA5JT7vmehPfFPkMYlj09YVaLyyXBHAUcAfnU9VUm27kwjZWE6DHYUUVnajqv9nnH2G5n4zvRfk/E1jGLk7I0bUVdjNQvXt9Y0y3WQqkrN5g9RjA/WtSvN73Uri/vjdyMFYY2BeiAdMV1Gm+IZ7pVSXTp5X6GSBcg+59K7KmHkopr5mEKqcnc6CsXxFZX13a2smnRJNcW9wJAjttBGCDz+NbVBIVSzEBQMkk4ArkjJxd0dDV1YydF0SPSw91cSC61KYfvrkj/AMdX0Uela561zeoeNvDtgzR/a2u5V4KWyb/16frWFP8AEuIHFrokzj1lmVf0ANb+xrVHzWMvaQjpc9AorzpfiXNn95oQx/s3HP8A6DWxpnjzSr+dYLmCaxdjgNJhkz9R0/KlLDVYq7Q1Wg+p0t3f2Fgge+vILZT0MsgXP5153d+I9buZ5desryRLKKQ+RaAfLLEpwSw7lufpV3xTZPZa8NTmt1uba8ZYkc4LQvj7uD2OM8VEMBduBgDpXZh6UFHm3uc1WpJu2x2+n6vpuqwpJY3kMpZQxjVwXXjoR1FXa8w0jSpdW8TxyWUK20VhMrz3QGGyOQi+uR17Yr1A1x16cacrRZ0UpuSu0JRRR3rnNgoopcHHSgAopKaXRXEZdQ7dFLAE/QUCK2padDqmmzWU3AkHysOqN2Ye4Ncj4fiuL3xFCt0hD6Wr+fxx5p+Ufpk13NGACSAAW68da1hUcYuPcmUU2mFFFLWRYlFLgjtSUAc14ouNrW0EMM1zceXMwihTcQDGVDHsBk96wNH0+TxDpNwWkYRwqsUgI2vNIqjCEfwxgdB3PNa2v6ha2F9qj3V1HAz2QjiDtgs2GOB696h8CNMYZJcExSJGh74ZY1PX/gRrWLstCGbPhyRlsDaOR+5OVA/hU9vwNaWoXsWnadPezcpCu7A7nsPxNZdh+51+eFenzD+tZvjGaa6msdCtfmluH3sP0XPt1P4Vs6anVS6PUyU2oX6mp4b1m41qznnuLZITHJtBQnDcZ79xW3WdbxWPh/REjeRY7e3X5pD/ABHufck1gab4m1LVvESQWloBYg/OCMsq/wB4t2PtUOn7RylBWiilPlSUtzsKVfvD602nL98fWuc2A9fwH8qSlbr+A/lSUCCsSGMf8JOWbrvY/pWxLLHDE0srhEXqTXOw3f2nxFHNbxOULjIxzjGCT6V0UU/efkZVGtEdFHMZZrhSBiN9gPrwCf50+oo5d9xcRFQpjYdP4gRnNS96xluaR2CgUUVJRyWtaRE3iCzEQEcd42HVfUdSPwrq4444YliiQJGowqr0FRy20M08E8iZkgJaM56EjBqatZ1HOMV2M4wUW2IzpGjSSMFRQWZj0AHU15Nq2tXXieedpJmt9GiPyRqcbx6t6k/pXqd9bm7066tA20zRNGG9MgivFZdM1myY6fNp90sgPKJGWViO4IGCK68HGLbb3Ma7eiRXla3DMtpFtjwAC/J+vtUPvXTaZ4G1/UFD3Kx6ZGRx53zOf+Ajp+JrlwTyGGGUlSPcHBr1IzjJtRd7HG4tatCllXlmC/U1Jbq11KsFspmlc7VSMZJNb3glbCbxV9m1C0hufOgbyhKgYKynPGfbNerw21tb/wDHvbQw/wDXNAv8q5a+K9lLlsbU6POr3Od1rQtQvvD+k28JSS7sWR2WR9ochNp59RmsdfCPiUW73bapbC7zxabT5Wz039d3vjFdlq98dN0K91BQC1vCzqD0Jxx+uK8WXUNRivRqn22Zr1TvMhc/MfcentXPhvazi+V2t5GtXki1dHp+iWMnhvTtV1XVmSMSbZXRG3bQq469yay7L4i+dqEcd3pqwWsjhd4ky0eTwTxg++K0fF139p+Hst0vAuUhbA/2mU15bgYI7VdClGspTqLUmpN07Rjseja149W3uXttHt47jYcNPKTtJ/2QOv1qtp/xDnEwXVrOPyTwZYMgr77TnNcGNxcRxo8jt0RFLH8hSqwYZBzXQsLSty2MvbTvc93a7gGntfI4lgERlDKeGXGeK8XutW1S+vGv5b6dZmbeuyQqI/QKB0Arq/BF9JeaRqnh+RyzLEzwA9lYEEfg2PzriEyI1DDDAYIPY1lhqSpylFl1ZuSTR7ToF7LqPh6wvZyGlljBc9MkcE/pXjd5NNe6jPe3MjNcPKzb88rzwB6YrqNJ8Yvpfh3+zRas88YYQybvlAPPI9s1yf1OTVYek4Sk2vQVWakkketeEdVl1fw5FLcNvuYWMMrHqxHQ/iCK3q8/+HE5E2rWZ6ZjmH4gg/yFegYB4PQ8GvMxEFCo0jrpyvBM4F/F3iGf7Xq2m6bDJotpIUYt99lHU5zn34HGa0NX8WmTSrBfD6me/wBT4iXjMQzgk++ePwJ7UzwJtgh1jw/dgGS2uW3If4kbj8uP1qHwl4Vu9K8RX13fRbIYC0do2QQ4J+97fLgfia7JRpJu6+HbzOdObS13/AoT2WseF9Z0a6k1ye9nvpxFPA7EqwJGcZPPXrXo56muHtZB4q8e/wBox/PpmkDbE/aST1/Pn6AetdvXNiXflT3tqbUlu1scR4zzDepdi0EssSL5TFgm5DuWVNx6ZVsZ9KyvCmqalYaOIbWJTYWkoiCeUqo4PIClTkHtzkZx6iu11qeE20kDQmXH3iBkIeo+priZ5ZBp8lpb3TxW8TK9rHHgJDg5bcCMlcHjk4rGMG1sbNo7m0gM2ojUohm3mXzEb1DDirS6dZ/2odSMX+lFBHvJ6D2HauaiLy6bZ3VpLvL4jjglYqwA4GMHA6Vv2N00jCF335BIJPII6qfWrmpLX5ExSOduNL1jxNqTHUUfT9OgciOM/eb3A9T6/lXU2VjaadarbWcIijHXHVj6k9zVmipnVcko7LsKMEnfqFKv3x9aSlX74+tZGgHt9B/KkJAUsxwAMkmlPb6CsnXbkxWQgU4aY4P+6OtXGPNLlRLfKrmdPLPrWoiCA4hXkZ6Af3jWzHCLER2ljCCzfM8j9Mep9T6Co9MtzYaS0/lGSaRd5UDk+gq9AsqwIJ33yY+Y+9b1Jpe7HZGUI31e44RojMyKAXOSfWl70tHeuU2EoJwCSQAOSTXO6r4phtbz+zNKtm1PUzx5UX3UP+0f8/hVNPDesawRN4n1Vth5FlaHag9ie/6/WtlSsrzdl/XQly6LU077xXoVi/lPeieXp5duPMP6cfrUMOu6rfc2Ph6dEPSS6bYD+FaljpGmaYgWwsYocfxBcsfxPNXfrQ5U18Kv6haT3ZUsjqJDHUFgXONqxEnH1q4CcdTikorJu7KsKDgg14XrUAtfEeqW4GAl0+B7E5H8690ryDxvam38ZXMmMLcxpKPc42n9RXdgZWm15HNiF7qZi6ddnTtb0/UAceTOpb/dJw36E17qeDxyK+frlQ1rKpOMqa9z0edrnQNOuH+9JbRsfrtFaY+PwyFhnujM8bSFPBd/j+PYn5uK8lIyDXrnjG3e58HagkSl2RVlwOpCsCf0BryIugiMm4FMZz7Vpgf4b9SMT8SO81OYzfB3T3zklYFP4Pj+lcNjnivQX0q6n+EdvaLC32hIVnEWPmOG34+uDXnZljVN+8beta4Zq0ku7IrJ3Xoek/Diyhj0W41QLme6mZN56hE4AH45Ncf4mt4rTxhqkMKhUaRZcDoCygn9c16L4Os5rDwhYw3ERhmYNKyHqu5iQD74IrivHVlNbeJ3v5EP2a7jTbIBwGUYKk9jwDXPRqXxEtTWpG1JFbwZM0PjeywceckkR9/lz/MVueJvB17/AGhLqOjRCeOYl5bcEBlbuVz1B9KzPA+m3N54lh1FI/8AQ7RWZpT0LkYCj16kmuxvvHPh2ymaH7U91IpwRbpvAP16frTrTmq16avpqKEYuHvnAQeG/EVzKsUejzxljgvNiNV9yT/Ssldw3BnD7WZdy9Dg44rt9V+IH2qze10ezlhklGz7RcEKEB4JAGea4+6aBIobW3cNHADlx/ET1NdVKVSWs1Ywmor4WdV8OQW1zVXHRbeNT9dxr0muK+HFi0WgXGpyLta/l3Jnr5a/Kp/E5NdrXk4qSlVdjuoq0EcX4kil0DxFa+LbVC0BxBeovdTwD/L8QKd4j8QPqf2fw94dcXE+oIC86HiKIjuexx19B7muunghubaS2uI1lhlUo6N0IPasrQ/DemeHxN9hV2eU/M8hBYL2Ue1VGtHlTktVt/wfQmVOV7LZlrR9KttF0qHT7UfJGMs+OXbuxq/3oorlk3J3ZukkrI5a8vrmylkaI/6wyRMCM4YsOfrin6doVtMBLLGGQKQVPTkVpahbLHL9rEPmxsR5qDggjow96rXmspBBi1gYqw6KOQa6IzuuWO4mupRnh3RLBZfNI2NgH8Jo0QPA8Sli7NM7MfrxUNtczQ3c6RIUU/MJT1AbnC+/J57Vt6ZZyqy3LbVB6qR1HtTqztHl7hCP2magkUnGcGnVWdVuFYIDHIpwVYYqKC62S/Z5+DnAJ7exrHkuroXN3L1Kv3l+tJSr99frWZYHqPoP5VzmqA3GuxW/b5U/M5NdGf6D+Vc9ONvimNm7uh/Suih8TfkY1fhRvSkCeGNZNh5baB94AYx+op5qN4s3qTlx8qFNv1IOakrGRpESuV1/U7691RfDOhvsuXXdc3PaBPT6/wCIHeunmkEMEkzdI0Ln8BmuZ8E27NpE+rz/ADXWozNI7nrgEgD881rTtFOo+n5ilq+U19H0Sw0Oz+z2UfzH/WSt9+Q+pP8AStKiisZScndlJW0QUVHcXENpbSXNzKsUMSlndjworzLW/F+pasJItOaTT9P5G/7skw+vb6DmtaVGVV6ETqKG53upeItF0klb/UYo5B/yyU73/wC+RzWBJ8R9FRsRWd/MPURBf5mvNlRVJIUZPU9zQxA+8eT0FelHBU1vqcjxEnsen2vxD8OzyrHO1zZFv4p4vl/MZxUvifQY/Etjb3unXEJuIgfKk3ZSVD1GR79DXlJwc1ueENam0XW4LMuf7PvZBHJGTxG54V19OeDUzw3s/wB5SeqHGrze7Ms2ngPXru4EV+sNlbE/vJBKHYr3Cgd/c16jFFHBBHBCu2ONQir6ADAFSUma86rXnVtzHZCnGGwcY9qwk8IeGkvvti6TEJN27bk7AfXbnH6Vtu6RxtJI4RFGWZjgAepNc3c+OvDVvL5YvJLgjgtBEzr+fQ1NNVHdU7/IcuVfEdPmqP8AZGk/a/tZ0y18/O7zPKGc+v1qHTNe0nWARp94ssijLRMCrqPXaea06h80HZ6FaS1FpGCupV1VlPVWGQahuru1soDPeXMdvEON8jBRWOPGPhppRH/asYJ/iKMF/PGKcYSlrFCcorRsh8cTy2ngq7+zExBikbNH8uxCwB6dPT8a8zWeOK2iit4lGB8zMoJJ9q9qIs9RsWUmK7tZ1KnBDI4PUVxtz8N7JpS1jq11aRE8RMqyBfoTg134WvCnFxmc1alKTvE4FuhJrS8PeH7nxNebFV49MjbE9zjAf/YQ9ye57V21h8PNGt5BJfz3GpMP4JmCx/8AfK9fxNdjHHHDEkMMaxxoMKiDAUegHatauNVrUzOGHd7yOb8SeIYfDFjbWdlbI9w67YYScJGi8ZPt2ArC0Tx5ezaxb2WrQwGG4YRrNECpRj0yCTkE8VieNLg3HjO7BOVgRIV9uMn9TWPp8Butd0y2UZaW6jH0AbJ/QVdPDw9leS1auTKrLnstj3boaKU8kmjB6YrxzvMibUdVjkfbobyICQCsoyR61Uk8UragHUtHvrRf72zcK6HoeaXtitFKPWJNn3KVhqmnapEZLC7jnA+8oPzL9QeRVbUNOhEMtzHJ5BVST6Vj+J9Mh023/wCEh0pVs722dWcpwsqk4II/Gt6/SS+0R/JG2SRFkVT68Nj+lKpBWUolQk72OZg0q/tbq0vbkDymRVeJcjc3PJbnrnv0wBXY280c8CyxZCnjBGCpHBB+lc1datBNHBapcXKuo3fZhFukYg9D7D16VpeHpfO06WXeCXndmXuhJ+6fQ1LT+Id+hrOGKfI2G7f4Vm3yLdWf2qFcOnDDvx1B9xWpUG5Eu/I8oDzVLkj+I8A5/DFVCVndGclch065Nzajccunyt7+hq6v3x9aw7AG11iW2J4bK/lyK3F+8PrVVIpS06ig7rUD1/AfyrntbVodQguV7gfmproT1H0H8qo6nam7sWRBmRfmT6+lFKSjO7CavEsSMkhtrlELg8Ar2DDr9KlrG0O8Mlu1i7bZFB2H2/8ArVqW7yPAPOUiRTtbjqR3HsaKkXF2CErodNEJ7aWAnAkRk/MYrm/BNx/xI30uUbbnT5WikQ9QMkg/z/KunrmNZ0q/tNT/AOEi0FQ12Bi4tu06/wCNOm004Pr+Y3vc6eisjRvEGn61Htgcw3S/6y2k4dD3+ta9ZSi4uzKTucD43vGu9XstBDlbcATzYP3jk7R+hP41x1/ciabYCBDF8qY4H1rv/FXhe61TUE1KwKNJ5YjkjdtucdCD+NUtL8AlvMl1l0JZCscEZyFYjAZj3x6CvVo1qcKa1OOpTnKRweK7z4crZOdQVoI2vEZWEjAFthGMD8QfzrgUDqpjk+/GSjfUHBqe2u7yyeR7O6kt2kTy3MZwSvXGa66sOeDijnhLlldnS/ECewl12GK1VDcRRkTunrngH3HP51ytnbS3us6dZwKXeS5j4HYA5J/ACoyDknOSe570kZlguRc29xLBMAVDxOVIB68inGHLDlTByvLmZ70Tlj9aTrXjVl4l8R6dIJItVkukByYbv94p9s9R+dd9B4nh1bwZqWpWyGC7toHEsDHJifacHPcHqDXjVMLOnbqj0IV4yOW8R6x/bl1cBpHGj2jmNI0OPtMg6sfUA9KxrLR9S1G3nurKzLwQglmBCgYGSBnqcdqpBiLSCDcWWMZxjuetXhr2qR6Kukx3CQWSghljXaXycnc3U5r2FBwio0zgclJ3kZyTy200eo20hjntz5kbjg8dvoa9oudXt7PQP7YuBtjMKybB1JYDCj8TivKtC8PXniO7SKON49ODDz7kjC47qvqT09q634hyhLfStPUbYt7SlB0IUAKP1rkxKjVqRh16m9JuEHI5XVLubUm+36nIZLuTmKEH5IF7YH+c1lh1bK5BPcCr1jbnVPEFnayvsF1MEYjsvfH4Cu78ax6Zp/hyDTrW2hhd5AY0RQCqjqfX2966XNU5RppbmPK5JyZxHh7V59B1aOaORvskzhJ4c/KQTjcB2I9a9mYhQxZgFXkknAArwcgb4wxwN65/76Fen/EC8ktvDos4Tta+lEJIOCExlvzwB+NcmLpc9SKW7N6E7Qd+hk6p40v7uWWHw+qQ2kfBvpRnef8AZB4x7nNc8nifxNDJvXW5XPXEiKyn8MVQuZcqltGu2GEBQo7nua66D4e3kmmCea9WK7K7hBsyo9i2etb8lGlFKSRlzTm7o4y4ubi/1C5v7sIJ7h97BPu5wBx+VbXgu2Nz44tOPltopJz9cbR+prDIKsQeortPhtBv1PVrwjiNI4B+OWP9K0rvlpO3YmnrNXLXijxRdnUp9G0mf7NHbj/SrwfeU/3V/qa4OWWRpi32u4l54keRtx9+tWdWSa217VbaYkObp3bjrk5U/kaveGLXQ73UJbPWpXieVQLZw+wbu4z69MZ4pQjClTukEnKcrFzw74r1DTb2C2v7l7qwkYIfNO54snAIPUj1Br1SR0iRpJHCIvVicAVwtt8PjFqiSXGoLLZxuGCbMO2DkA9hXaXNnBdshuFLhMkJn5T9R3rzcTKlKScPmdlJTStI5q7S48VahHarG8OjW0geSU8G4YdAPaujur60sgqzvhmHyxqCzH6AVZUKqhVUKoGAAMAVymsST2GqXNxMzraTbCJVGTGQMYPfaev1rFNTai9EXK6V1qKYd0mo380EkBuAsMMcvDKo5JA7ZqnA19ZXxuLKWKPzF2zLKhYS4+6eDww6fSnpIZkWfeHVxlZAchx6g0kxzEcHvg4r0Y00o8nQ4nNuXMaVjr1097DBerbss0nlK0O4ENgkZB6jit6V0SaAlMszFVP93jP9K4zRIJ7vxLIzxCOHT3KxrnJOR9/8QePxrspPKa6hRwTIMuuOgxxz+defU5VNqK2OyHNypy6mRPlfE0ZB6sv8q3V++PrWER53ibI6I38hW6v3x9aKv2fQIdQPUfQfypKU9R9B/KkrA0Oc1qGO1vY7mCQxyv8AMVXsf71bKvctbW0rridsBkH3efX04rKMZvfEZD8ojdPZf/r1uguZpCT8owAP5muqo7RinuYwWraHUUVj6tri6fPFYWds9/qc4zHaxnGB/eY/wrXNGLk7I3DVfDmmatJ58sbQXQ+7cQna4Pv61RSDxbpWFhnh1i3HQS/JKB9e/wCZpTrGuaZcW7eILK0WyuHEXnWrsfIY9AwPUe4rpSMHFbOUopJ6omyMiLXMYW+065tX75XcPzrTgniuYhNC25D0OMVJnjFAwBgDFZNp7IauePeKLL7B4tv4lXEczC4T6N1/XNY54rvfiLZgR2GqKv3WNvIR6Hlf1B/OuCr3cPPnppnmVY8s2jrPD3gh9WsodSv7wwW0w3RxQYLsPUseB9K6Gf4eaFJAy28l1BNj5ZDKWwfcHg1ieGPGFlo+i/2fqEU7GJ2MRiTcCp5x145zUes+PL2+ha10y3NjC42vM53SY9gOB+tcsliJVGk7I2TpKOpyfkEWrySEbo5TEcdDjuPyq94aVpdfl05ORqdnNbMPcKWU/gR+tU5pUaCO3hBEUfTPVj6muh+HmnyXviOfVin+i2KGJH7NK3UD6D+dddWXLTbZjTV5qxyke4IFkXa6/KynsRwRWzoOpaFpm/8AtfQPt8m4vHcKA5H+yVY4/Gum8V+Dbia9l1bRYxI0p3T2ucEt/eT3PcVwkkNxDIY7izuYXHG14WB/lSjOFaG43GVORv6t4y1nUWCadK2kWajCxw43n3LY4+gpmpX95rfhjTdWvG3va3EtlJLjHmcKVb69R9aq6X4c17V51S3sZLa3P3rm5Uoqj2B5Y/SvUbfw3pcHhtdAMRktNvzEn5mYnJfPY55rCrUpUbKK1NYRnO9zx5SyusiMyOp3KynBU+oNOuLmaZ2nurh5XP3nkYsfzNdZc/D3V47hhZ31tPAT8plyjge+AQa1dF8A21rcLdazOl9IhykKLiIe5zy38q0liaSXNe5CozbsebuPMiIU4JHB9PSup8SawmveGdKv8FZ7WcwXUf8Addk4P0OOKfqXgTWLS8ddJiS8sycx5kCug/utnrj1Fbmi+CTD4Z1Gw1WVRc6iwdjF8wgKj5MHuR1P5VNStS92d9hxpz1jY85yQQy8FSGH1HNdtefEG5u9Ma3gsPstzIu15d+4D12j/HpXL6joer6NOYb6zldB0uIULxuPXI6fQ1HZ6bqmpyCLTtNnmJON7IURfcseK2kqc0pS6Gac46Irn1NehfDVR/ZeqNjk3YH/AI4K4O/0+80jVJtN1BlM8eGV1GFkUjOR7dR+FX7C+vrXwdq32VnhjmvIYjMhxgFTuAPboo/Gprx9pTtF72Kpvklqd94p8KR64ovbNli1CJdoJ+7MP7reh9DXlVxBJFLJbXMJjljJR426qavabquo6Tcebp9y0Z/iRvmR/qDRf3kmpXU+oXjq93MQCFXaqgccfgKKNOdP3W7oVSUZ6rRnX+BPElzcTnQNSlMrqhe1lY5ZlHVD6kdQfSu/rxvwfFJcePNP8rP+jrJLJ7LtK/zIr2SvNxkIxqadTsoSbjqFVb+2S5sJ43XJ8tseucVaoriNzhPNgtNAtZpJBHaRQADHLHA5AHrWJFrkqX7WN/pMtrIyLKohlWZljYEqZFHKMQCce1dbqekW0mpRWlskcclwCZX2j5Y+hx7knFS3/huyh+zmGNkkGI1lSQrIOMDnvXYsTPojB0IdWL4c2yXdxPCG8l4kUuyldzAnoD7GtnzrcLLfqWOFKAnocHt9TWdojyOl5pF9/wAfVtgGRflMsbZw3seCD7irVyPM8uzt1ARMAAdOKyV5yvItpRVkQ6TEWlmun6n5R9Tya2F+8PrUcUSwwrEnRf1qRfvj61E5c0rjirKwHt9BRQeo+g/lXP8AjCeWDw0/lyPEks0UU0iHDJGzAMQfp/OlGPNLlKHHV/Ddhfu0utWyz5IKmQHGeo4rVttQsL5d1lewXA/6ZyBqitdF0ixhWG0062jQDH+rBJ9yTyaxo9Psbm4mvLjw9HpTIGRLliEfnjOFrV8su5KVixN4t0GCd4vtZl8s7XkjjZo0bphnAwOah0iKKw1WVZFkvNWvv31zcKvyRp/CuegGOgFZUWqtb+HZPDKaDcT6jHGbd4I4wYiSOHZugBHPPNXtHkutR0WDTbbV5dOvrCNYbmJ4FMgIGM4PY9iK0cFFO39eYy540aJfBmoeaQCyhYx6vuG0D3zW3B5n2WHzf9Z5a7vrjmsW38MQi9ivdV1C61a4hO6L7QQEjPqEHGa3WbarNgtgZwOSawk1yqK1GIzororMAz8KPXvTq5y/1SX+0YWFu0YgOQsgwWJ6/pW7bzm4i3mCSH2kGM/SiVNxSbEncqa7po1fQbvTxjfImYyezjlf1FeLYeN2hmQxzxna8bcFWHUV71WbqWj6Lfgz6nY28pUcyuNpA/3hg10YfEeyvFrQxq0ufVHi+QKjM0e8Rq2+Q9EQbmP4CvTDo3g8Pi10MXjeuW2fmxxWhaK9sdmm6bY2GBz5UYLAfhiu54pdImKwz6s4XSPBGs6w6yXyvpVg33iw/fyD0Vf4fqfyr1OwsLPSdOhsbKFYLaEYVf5knuT3NZH2m5nmMcl5PjOCVXYo/HFM+w2r3DebvkUD7zOWyfoTXHVlOr8T0OqFNQ2NyS9sov8AWXcK/VxUJ1rTc4F6rf7gJ/kKyvs0KlfJiiQA/wAUeTVklFXakYTPcGsfZo0sWDrliThfPc+0TU061B0W1um/7Z4/rVaMOjFmkaTI6NjH6U0JiUSb3JHZjkflT9nELFv+2E7WNz/3yP8AGl/thAcGyuf++R/jUQkcNuKqDj+6MVWuZoLcG7u547dEwCzsEUeme1HJHsFi8dZgH3rW6X/tnn+tKNasv4hOn+9E1VGbzXWUPxgEbT8poYO77hI0YHZcYo9nELF0a1pvQ3ioT/eBX+lWEvrSXGy8if8A4GKyZQXYEFQAOhXOajmt4Xi4t42f/bHH6Cl7OIWNS/0nTNXjQahZQ3ap90sMlfoRzTZdF0uTRZNH+xxx2LrtMUY2475HvnnNZLWdtHFviSRXH8MTFT/PFTRG/WLfBeTcfwTqGx/WjlklpIXKji7/AMB63aSkae0eoW38JLBJB9QeD9QaqQ+DPFFy4jNjFaA9ZZ5RhfwXJNejpqlzDgXtqCveSHnH1U1pwzw3MQmgkWRD3FbvFVorWxg8PC5jeGvDVr4dtHVZDc3k2POuWGC2OgA7KPSt4daTvWbf61Y2MMh89JJ1yBGhyd3v6Vye/VlfdmvuwRehmiuIhLC4dCSAw9jg/rUlct4d1i0hszZXcywsrFlZuAQecZ7c106OkiK8bh0YZDKcginVpunJpihNSVzH1ARxa1FLO2yGSIRl/wC6wbIqDUN322G6N6Ai8qGbAIHfPTFV/F+o29vDb2s1yLbzpEjMmcEl22hc9ge59BXJ6roNxZ+IIIoLi0ubIKAzgHMEnVQ6liGU9PXmslc1utDudD33mpX2sYzBKqwwtj/WBSSWHtk4H0q/IVtboNjCN/Kl02XzdIgdVEbFMFR0VhwR+YqG8bz9MhuOp4zj36/rWtPV2ZnPQ0qVfvj61Ws5POsonzk4wfw4qyv3x9azas7FJ3VwP9BVa+s4NR0+exuVzFOhRsdR7j3HWrJ6/gP5UlF7O6A5W1v/ABLo9uunXeiTauYvkiu7eRQJF7bwehq7p9lq97d/b/ELwpGpzBYxHcsX+0zfxN+lbtZPiTUTpvh+5kj5uZh5EC92kbgY/n+FaqTk7JasVjP8JZn0zUtXYHfqF5LMPUqp2r+i1av9LTWBbatp1wbLUYR+6uAM5HdHHda0NJsRpmjWeng5NvEqE+rdz+eaxoL1dKvp4Q4MEl02YipzEOMsCOMEnOKHL33KIxy+I7qwHl+INJntWXj7RbqZYX9wRyPoa1NP1nStVyNPvop2UZKA4Yf8BPNW7e5huYvMt5Q6dCRWZrGg2mpwmWJFttQj+aC6jG1lYdMkdRSvCW6sBdubQXF1azHH7liTnuMcfrVrrzUFn9qNhAb4ILrYPNCHK7sc4qes23t2Ajmmjt4JJ5W2xxqWY+wrnju1GdJr6QLkF4rduij1I7mtHXhu0sR5wrzRq303VU3RNKQF/eoMMfbqMVvTWlxixiVX8xpASBgKFG0Uyaa3tTvuJIoPNbG5yF3H096dIpeCSNXKFlKhh1Ukda8sn0LXPt8WlzxSuzMfLkJLJz1bP061vGKluwZ6t3+lcnqVx4ptr2yifULK3W+uTAnkwligxkE7utdTEnlQRxbi2xQuT3wMZrF8SwXEkemTWsLyyQX0TkIMkLyCaUdxss2/2631O0srjVYbrfFJIyyR7JXII5XHAUD8aydO1OGXxF5z318yXUrwI8kQFtKR91U5yMY69609QtLmTxRpd3bxZhSOeKaTP3Ay8frXO6LpU+m6/b6fJZW1xNAfMe6kuixWIk4ZI/4W7VSSsI1JPFgaZI7LSLm6SaQwQSghVlkB5XnoPetjStRGpWjytCbeaGVoZYWOSjDrz3qu+ihYNNit5VhWxujcAKudw549utT6Zp32CfUJDIJFu7gzgAY25A496l2toBzOsXep6Lqs+n2M6FNXO63aaTm2kJwx57dx71o6kEtdIi8O21pcancCDLAFS6r3fL5GTzj61pXOjWl7PNLeIs7yDajFf9UAcjHvmqNzpetwaguoaZe27TvALef7QpwcHIZcdxVJp2A0tEuLS80W0lsI2itwgjWN/vR7eNp9xisDRfEOnp/apvNVRZvtkpSOZzwo4AHtxXQaPpyaVpcNmJTKykvJIRjexOSarx6bs0OeGWztpblxKQCinJOdvJH0qbrUCjo+tsPC1hd363V1c3G84hiMjHDHrjpgVYuvEmmw6F/akUwdZFYQqykF3A+6fQ59axbm11OwsdGszHfJZQ22JVsZQrmfPAZs9Ofzpv2LUrf4aXsU1vIl3LI7yRsMsFMgyfrgE1fKnqB1Gk6nb6tpsV3bzxSkqPNEbZCPgEr+FWGu7RLtLR7mNbhxlYi3zEfSoNKuLC606OfTE22x+Ufu/LyRwTjA/OuS8W6PfvrUd/ZQyzidQhEQJKMBjt0yO/1qUk3YZ3K7C7SAKxYbc9agDy6c8d6ECKf9einKuM4z9R1rN8MaVcaRpLQ3L5kkfzCgORHxjH19a0ruMpDPcM4MZhZdhPQjnP60mlewHRgggFTkEZB9aoX+kWV/BIrwIsrAlZFXDBvX3qxY7v7Ntd/3vKTP5CrFcak4u6IaTVmcz4c0m1ezN7cwrNIzFVDjIUDjp65zXShVVQqqFUcAAYApsUUcMYjiQIgJOB05OTTLtpI7Gd4h86xsV+uKqrUc5OTFCCirHJ+KbeC91CK2ls2vIpNocoN3kMuSG/UjHWuE0Tw3bW3iW/Nhf3V5HLJ5z27ljl8/KTxhR9STjivUkljt9EPn25mSThGHJOR1/Oo7KGJdbhWIfI1t5kg9SCApPv1H4Vnqkaqxq6dbNaadBbu251X5j6knJ/U1FeSJLoszqmwdh9GxV5mWNDI7BVUZJPYVnagqW2hmJGLBiACe+TmtKavJeplN6MXRiTp3PZyP5VpL98fWs/SE2aYh/vMW/X/61aC/fH1oqfGwh8KBu30H8qSlP9B/Ks3VdSFgtrCgJuLyYQRYHQnufYVCTbsihmq69p2jqFuZGkuH/wBXbQjfK59lH9ayLa1vbzUk8SeI0+zJb/8AHlYA7vKJ/jb1f+Vben6Rp+mzSSQRh7qT5pJ3O6Rs+/UD2pmrzrGsMZGdxJ/z+dbwtflj95MnZXNKN1ljWRDlWGQa5qK9sDqd0LpHliIfc4XgFWxt9eMV0cZSJYocgNsyB7DrWLqelyMJXtvLEcpLSIxK5PqCOhNY3UWUtVYxbTU2N6Bprs9pC6kbjyMnBU/3hg8Gu4Iwa5HS9OTUI4lkUQLFnyRETkgHqW64z0rVkF1bXYgVnRtuVfcWU/UGh66ofkbFFQWlx9pgLMmyRCUdfRh/Sp6kCtfWovbCW2J2lx8p9COQfzrDt7syRy27wqt7FgSI/BBHcHuDXS1UvdMs78KbmI71+7Ih2uv0IrWE+XRgZbyRxypGzjLjIwCR9M0GaISeUZVDn+HPJqU6LeJxb6s+0dBNEG/UYpn9lat0/tG2+vkn/GtuaPcdxgmiMnlB/n9MGljcSMQFdcDqylQfpUo0e/biTVwB6JAB/M08aErf67UruT6ME/kKXPHuFyuju7fNC0a+rEVCGhW6aeRbWJimwybxvIznGcdK0V0DTB9+KSX/AK6Ss39asJpWmR/csIB9UB/nS9pEVzD+326Sfvb622f3V6/zpv8AaVqH3fblKZ+6sR/nXTLBAn3LeJfogFSYA6AD6Cp9quwXOVGo2ofcbttn9zyj/PFH9o25k3C/jCf3WjPT611VIVVuqqfqM0e1XYLnM/b4GlHl3tqU7gtzUpnZnAh8mRPUS8/lit1rW1f79rC31jBqtJo+lSffsIfwXb/Kn7WPYLmNf2kF7EkN1ZNcRI6yjBwNynIPWrEkwjYeYHJbnKqT/KrTeH9N/wCWYnh/65zMKadEK/6nU7tP94h/5iq9pELleSaGEr5kipkcZpGnhjUM8qqrDIJPUVOdJ1FeI9URh/00gH9DTBperf8AP9aj/tif8afNHuO4zzgXUJG0gPO4cAD61V8tdSvmsrbPlFw9y4OQq/3c+px0q+NCeRgbvUpnXukIEYP9a1be3gtYBBbxLFGv8Kj9amVRL4REvA4AwB0FFFFcwGXqmpG3lisLaREu5+QWGdi5xn6+lc7faTdySNFPM12knMcrMxJP5jgU7X0WXW549uyZVifdnlk5/wDr1be/KWUWnzOZmlAEm3/llGe31xW0VZCMKLUbyzvLe1jncWjkRhiPMGSdu4A9s4rutPsRZxsWkaa4kx5kr9TjoPYD0rjr23EdypU4idVjhAOG5fA4rvHljjZA7gF22qD/ABH2qJrXQd9CK5h+0RfZ/MC7iC47lc81k63MZbmGzi5K8kD1PQVelkTT4prqdxJPKcL2+ij2FZ+k2z3F01/Pzgnbnu3r+Fb01yrney/Mwlq+XubUMYht44R0RQtSr98fWkpU+8PrXLe7ubAeo+g/lWfqulW+r2qQztJE0TiWKWI4eNx0IrQPUfQfypKabTugMvStFh0yae5a6nvbu4wJLidssQOgAHAFVdeO2e3Pbaf51vVj69DvtI5sfcbB+hralJuomzOovdZpuqfa4ZjIAShVV/vdD/SpHBMbAdSD/KqdvJHc6Tb3J3M0HzYTrlRgj8quI6SRrIh3IwyD6is5pplRdzC0RSumRyI22eFPKZT2I6iq/nahNdStdSeUApGSOvsK0brTJBctdWM3kSt99cZV/qPX3rK1LT9VurC4j85Edo2AMadSRxkk8D6VnzW0Zty31Q2w8UaXbyXEly80UcsqxpK0Z2uwXnB79O1Wl17U3jS6XTIGtZeUH2jD47Z4xmvP9YfxDANKtbOexn0W3ulmkhuWxcGXd8kYHoDx7Dmun0ozz6OIp9hmsX8iZoiWjJ6/Kx6jnrXVQhGV7nNWco6o3hql9fRbktH06FP9bLMQT9ExwfrVHT7swaxCI5Z/KnlMTrK5YEkEg89DkVGD8u3Jx6VFIrKVZG2MkiyK3XDL0/CuxUoqLSOb2jbTZ2lFZOm61HeTLazoIrllLLt5WQDrg+vtWtXmSi4u0jtjJSV0FFFFSUFFFFABRRRQAUUUUAMlkENvJM3RFLH8BTbeYXFpFOBgSKGx6ZrK1uDUpLWVo7hDbDlo1XDY9z3qPQYdSFqkjzqtsTlY2XcSPb0rf2a9nzXMed89rG9RRRWBsFFFZd7rUFrcmzt4XvLwAExR8BM9NzHhf504xcnZCbS1YzUb+4S5lit5hCkCAu20MWY9Bz04qC08RWyFYNVljtnYEpMx2xyY68nofaqsnmfZJ/tjRfa7ibzGSJtwjUdAT69KotCjjbIiuoO4KygjPrzXoRoRcLM45VWpaG8vijw80mxdWgbnG5clR9WxirpV72Vo0m2RgcbT973rjbh3NtOkSgqVKBMcOx4ArU0IC3hh0xpwbq3jCNLG+VZcdvXByPwrCrRjTtqbU6kp3JLrT5PtUzC2V7iFP3cnVWGehB/zmsjTob14zI0DhpTvLAqQ31PX9K3V86xaV5pvN8z5QO7HsAK07Kzjis4g8Y8wDk+9czk1pE6Ul1MfT9MK6gJJ0RXI3BVywAHGSx6nmtO6u7GzuGm/11yRtVQc7R6f7NXP3ZvY1yRIqMQoHGMisSytYJdUmSVN6qWIB6ZzWtOKd5SZjUk9EhkNvdavc/aLglYRxkcDHov+NdCiJGixooVFGAB2pwAAwAAB0ApKmpUc/QcYcoUq/fX60lOX7w+tZlg3UfQfypKU9R9BSUCCo54VuLeSB/uuMfT3qSihO2qDc53Srp9OvpLO6O1WOCT0Vux+hrbY/ZZEjjg/cOTkpyVYn09Kq6ppq3qb48LOowCejD0NULHV5bJvsl8jFV4B/iT/ABFdjXtVzR36o517jszoeaQjIwRxVWAwTTefa3ZZGOWjzkE/Q8ipEe6M3ly2wVcnDq+Rjtkda5XGxupGPr2nwPYnai75HWNcgZBJ4Oe2KoESWtqNPtoH8pCScDlj6k1v3kMepWDRLyN/IPBBB/Q1jS6Jev1ubhv+BgmtKVSNJtNCqQdRKzKYcq+10Kt1Ge9VppGaeKFIXnlmcpHGhC9Bkkk9BToLA2Ez2s7sscjlo3k/gbuCfeq9zZvPqRWJ8taQvkgbl3v29M4Fd3t4cjmmcnsJc/IzT0bSdSe6j1SVI4fJ3CKAc4JGCxPc/pW5BqTiXy7raV3bDIo27G7Bh/WktHuYNN8+Aibei7QfYYrOnuWg0+6nvYWDy8fd4z2z/ntXBOTqO73OyMVFWOguJ47aNnkycDO1Rlj9BVCPXbBkzMXt5P8AnlIPm/IZrntO3y3KvLcPPG7ZIE+GOepOcE/QVt6nZ29vbiZYxH5YwHAz19+9a+yitGTzM14pY54llhkWSNuVZTkGnnpk8YrmNGvo7KWSCQRRwO255N+AGx1x6HH51Y1LV9Pu0j063vVaSeURuq5DbOrf0H41jOHLKxadyzJrkWT9ltpbmMHHm5CIT7E9akttZtZp1t5Ve2mf7iyY2v8ARhwaxpLyzl0kqYVa5lJVVI4hUHjFY8enTuPs/ktPA5+aEnhvceh96fs9BnVz64N7rYW4uFjO1p5HEcQPoD/F+FRxa+UI+22yxwk4M8EnmIp/2uMge9ZtjcXFvbODAiEjYgbkRr2AH+c1GtzZWsCBY908jeXInZlNHIB2DKskTIeVdccdwaSKNYYEhT7qKFGfQVjaFPcJovkGJpHtpXiUsf4Q3y/Xj+VWhqhjJNzCEjU4Z0Odn1HXHvWeuwWL09xFbReZM+1fpnNZra/ZeesUKST56tHj5fwJzWeb1NRv5ALom3LAoQMceg9cnJq7rFnYW1s0vlQqcAcnaT78c07AaLXtqls9w06iKP7x9Pwrz2712y0/VL22uRKoubgTAbD5il+BkDPBxgH8KddCB4mdrqdwF5jjYr8pPYnnPpxWJeQ+KtU8QWuoya7aSmG0aG1SzXEzOwALP2Cg/NzjBUVcJ+zdyZw51Y6y0liu7MXlrKs1vu2717H0NOaVQdpNRadZXdrptzalhcSG6aR3X+Jm5zz25PWopheyTC30to2eI5meT7p/2c4Nel7WPLzSehw+zk5cqQ26Eog32mDcQsJoc8gkdVI75Ga6PTdPhutPjuciRZ1EgLKB27Y6YrNtbTVA4MllA79m8zj69K6bTbY2mmwWxOSg5IGM85/rXDiZwqNcrOujGdNO5Hb6bBBJ5gQbvXqavCioWnja4+yKWaQqSxT/AJZj1J7e1cqj2NXLuInk+dLerJuAXYfRdpJNZWjEy3k83bH8zT9WnistPTT4OCy4x6L7+5q1pNsbewUuMPJ87D09BXV8NNvvsYbzS7F+iiiuY3ClX7w+tNpy/fH1oAD1H0H8qSlPUfQfypKBBRRRQMKgubS3u12zxhsdG6EfjU9FCbWqE1fcw5NBIbdb3OPQOMEfiKrrJeabqUKXVwxTgkbiQQeO9dJWZrNmbm0Esa5ki5x6r3FdUKrk+WexjKmkrxL2BFc7EhO2XLlx03e/1FTVj6Vex31mbC4Y+YFwDnBZfY+orQEgtkijupwXY7VcjAb0z71lODTsXGSauLPaw3AIkQNng5Gc02Oyt4oTEkaqh7KMVY5orGyNbsyDY3VsW+yTlFJyVK7lPvjtVe4024njea6czsoOxSNqofUAfzrfoIB4qeW2zK5vI5W38iRGkljAMb5kjxnynHOV/nUtyLy4tUa1uGUFsh4yApHf61sXGmW1197dGcjLRnBYeh9RSR6WIpfku5FtscQKqqM+uQM12KqmrvcxcThNViu/JW2Uws00giabyyFRjyNxGPT8zWTd3+rw+OJdX1Hw9Hp4Ty4LfyZA5uzvyCFHou/J7Dr0r1U6faC2NssCCE5ymMg5659arW2h6baOz21rHFIwxvAyfpk9BWM6jk7lxSSMGLS5HvBdwkvbyoGXHTB6Guht7dLUCQjccY+lU0M+kTOyqZLQnLRAZMZ9QO49qpy6lNHdCZF3wSn5dhyrf4GmpOY2rBOwZmCpkt2FZc8CafcS3V/n9ym7YOoPYfUnAq5p9+8TyXrqgjXgFv4T/U1o2+nyX8ou72Pau7fHGw53f329/QVcpcqsJK7HeHp7kaWlxJA2794ZEzzv3ZP+FKl0bi7uJ5bbyozGc7u+Ov6VObO7tp2mtZgN33kcZVvf2NJ9lvLw7b2RBCfvRxAjf7Ent7Vz85XL1MLTFlkBgdZIXUA/IApdT0IPf3qzcrBHNFZDeJHON0gPA9ya3ZdPhkZWKBtvQHt9PSq8+jW10VFx50ir/A0rbf501J9R6dDNtdNik1gqAXiXDNKD94r0H581vpaxq5YgZPXCgZ+tPhgjhACqAFGAB0AqWlvuK/YxrjRt9w7xSSRrIMN5b7cj0NXbWwtrODCxoqqM+w9TVyq8hhu2lsiWOAPMK9Bz93Pqaajf0E5DY7q2Z1VY5AX+6TEcH8ake5CS+WIJnbOMqnA/Gsy51S4S9a3s1V0TjAXOcdaiOq6meEt+f+uZroVF72MHUNh1u5J8JIkUIwSQNzN6j0FU73VLWyEiW6o87HJ29M+rGs9otavuH3oh67jsH5VdtNEghYPcMJnHRcYUf41XLCHxu/khXlL4UU9OsJb25+33uSpO4bv4z/hXQ0UVjUqObuzSMVFBRRRWZYUq/fH1pKVfvj60IAPX8B/KkpT1H0H8qSgQUUUUDCiiigAooooAwdS0mRJftdgCCDuKLwQfVf8ACn2mtQzRfZtTQc8FyMg/Udq26pXemWt2d7Lsk/vr1P19a6I1U1yz+8xcGneJO6zNHG9hNEUUY2sMqfxHSllmkhCH7NJLkfN5WDtP41hnSdRtGL2k24f7DbT+VL9u1qDiSJm/3o8/yqvZp/C0yedrdG1JcrHEkhhmO7+FUyR9R2oM0htxLFbOzE/6tiEI+uaxv7W1I8C3XPtGaXzNcueFDoD7BBS9i1vb7x+07Gs4vHt/laOK4HzbR8wI9OfX1qdCWRWKlCRnaeo9q5plvNIu45pG37/vHOQw7jNbkBhuZFvbaZgGGHXqG9iOxFTOnyq62KjK7LVFQxXMcsrQ4aOVeqOMHHqPUVPjFYNNbmidxkkauPmH0NZU2l7JzNbERSHk/LuRvqta9L6dqVuxSZkWWkRxSi4mImmByvy7Uj/3V/rWmXjSRIifnfoO/wBaYLkvcGGKF32nDuflVfz6/hVG8u4NPeTyT5l1KcsWOdo/w9BWkYOTsRKdlc0EmikkeNJAXQ4Ze4/CpKx7fVLaaVHvIVSZOBLj/OK0YhMZfMS7WaBjkgqCR9CP605U3HcmM7k9FQ+dOJtjWjbCcBw4Ix6kdaRriQTmJbOZhnG8Y2/XrUcrK5kT0HjJPAHeoZje+btt0hCY5eRj/IVHdx2hIlvZf3YGPLZsKffHemog5Ekj3BnWKCL5eC0r/dA9B6mqWpX0VlG8FsFWd8s2P4c9SfeoLrWiw8mwUjPAcjn8BRYaS3mC5vhls5CHnn1b/CuhQUFzT+4ycnJ2iS6PZNDF9plGJJBhQeoX/wCvWtk+tJRXPObnLmZrGKirIM0UUVJQUUUUAFFFFABSr98fWkpV+8PrQAHr+A/lSUp6j6D+VJQIKKM0UDCiiigAooooAKKKKACj6UUUAGTRRRQBFPBFcwNDMu5G/Me4rAktb7SJjNbsWi/vAZBH+0K6SitYVHDTdGcoKWvUyrbXbeQAXEZib+8OV/xFWrd7BX3wXYIP8JlyPyNNn0uynJYxbGP8SHH/ANaqT6Amf3dyf+BLmtL0n1sRaa8zQRVjl8x9QZlGTtZlxVeS40mGYzvL5soO4fMX2n27Cqg0Bu9yuPZKsR6HbJ/rZJJPb7oo/dr7Qe++hXuNYuJ28myjK54B6sfp6VLY6SVbz735nzkJ159T61qQwQ267YYlQew5NSVLqpLlgrFKF3eWpUutPtrrLOmx/wC+vB/+vWYdJvbd99rOD9G2mt6ipjVlHQbhFmF5+tw8Mjt9UDfyo/tHVegg5/65Gt2jNV7VdYoXs33MBm12cbQJEB9AEpY9DuJG33VwB64O5vzreoo9vJaRVg9muupXtrK2tB+5j+b++3JNWKKKxbbd2aJJbBR2oopDCiiigAooooAKKKKAClX7w+tJSr98fWgAPUfQfypKcVY4wD0FJtb+6fyoEJRS7W/umja390/lQMSil2tn7p/Kja390/lQAlFLtb+6fyo2t/dP5UAJRS7W9D+VG1v7poASil2t/dP5UbW/un8qAEopdrf3T+VG1v7p/KgBKKXa3900bW/un8qAEopdrf3T+VG1v7poASil2t/dNG1v7p/KgBKKXa390/lRtb+6fyoASil2t/dP5UbW/umgBKKXa390/lRtb+6fyoASil2t/dP5UbW/un8qAEopdrf3T+VG1v7p/KgBKKXa390/lRtb+6fyoASil2t/dP5UbW/un8qAEopdrf3T+VG1v7p/KgBKKXa390/lRtb+6fyoASnL94fWk2t/dP5Uqq24cHr6UCP/2Q==";

const SVG_DEFS = `
  <defs>
    <radialGradient id="pearlGrad" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="55%" stop-color="#f8f4ef"/>
      <stop offset="100%" stop-color="#dfd5cc"/>
    </radialGradient>
    <radialGradient id="pinkPearlGrad" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#fff8fa"/>
      <stop offset="55%" stop-color="#ffd9e5"/>
      <stop offset="100%" stop-color="#ebb4c8"/>
    </radialGradient>
    <radialGradient id="blueBeadGrad" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="55%" stop-color="#c9e4ff"/>
      <stop offset="100%" stop-color="#92c2f2"/>
    </radialGradient>
    <radialGradient id="creamBeadGrad" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#fffef9"/>
      <stop offset="60%" stop-color="#f7ecc8"/>
      <stop offset="100%" stop-color="#e4d29a"/>
    </radialGradient>
    <radialGradient id="lilacBeadGrad" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="55%" stop-color="#e8d8ff"/>
      <stop offset="100%" stop-color="#c3a7eb"/>
    </radialGradient>
    <linearGradient id="silverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="50%" stop-color="#cbd4e1"/>
      <stop offset="100%" stop-color="#8b97a8"/>
    </linearGradient>
    <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#7c8ea6" flood-opacity="0.18"/>
    </filter>
  </defs>
`;

function buildSvgDataUri(bgTop, bgBottom, innerSvg) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bgTop}"/>
        <stop offset="100%" stop-color="${bgBottom}"/>
      </linearGradient>
    </defs>
    ${SVG_DEFS}
    <rect width="240" height="240" rx="28" fill="url(#bgGrad)"/>
    <circle cx="38" cy="40" r="18" fill="#ffffff" opacity="0.45"/>
    <circle cx="204" cy="196" r="24" fill="#ffffff" opacity="0.38"/>
    <path d="M196 36l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#ffffff" opacity="0.85"/>
    <path d="M44 188l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" fill="#ffffff" opacity="0.8"/>
    <g filter="url(#softShadow)">
      ${innerSvg}
    </g>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function phoneStrapLoop(cx = 120, topY = 20) {
  return `
    <path d="M${cx} ${topY + 34} C${cx - 14} ${topY + 10}, ${cx - 8} ${topY}, ${cx} ${topY} C${cx + 8} ${topY}, ${cx + 14} ${topY + 10}, ${cx} ${topY + 34}"
      fill="none" stroke="#c8d2de" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="${cx - 4.5}" y="${topY + 32}" width="9" height="8" rx="2.5" fill="url(#silverGrad)"/>
    <circle cx="${cx}" cy="${topY + 44}" r="4.5" fill="none" stroke="#a6b3c2" stroke-width="2.2"/>
  `;
}

function keychainHeartClasp(cx = 120, topY = 20) {
  return `
    <path d="M${cx} ${topY + 26} C${cx - 18} ${topY + 12}, ${cx - 16} ${topY}, ${cx - 7} ${topY} C${cx - 2} ${topY}, ${cx} ${topY + 4}, ${cx} ${topY + 7} C${cx} ${topY + 4}, ${cx + 2} ${topY}, ${cx + 7} ${topY} C${cx + 16} ${topY}, ${cx + 18} ${topY + 12}, ${cx} ${topY + 26}Z"
      fill="none" stroke="url(#silverGrad)" stroke-width="4.2" stroke-linejoin="round"/>
    <circle cx="${cx}" cy="${topY + 31}" r="4.8" fill="none" stroke="#9aa7b8" stroke-width="2.3"/>
  `;
}

function starPath(cx, cy, outerR, innerR) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const angle = (-Math.PI / 2) + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return `M${pts.join(" L")}Z`;
}

function heartPath(cx, cy, s) {
  return `M${cx} ${cy + s * 0.85} C${cx - s * 1.1} ${cy + s * 0.1}, ${cx - s * 1.1} ${cy - s * 0.8}, ${cx - s * 0.45} ${cy - s * 0.8} C${cx - s * 0.12} ${cy - s * 0.8}, ${cx} ${cy - s * 0.48}, ${cx} ${cy - s * 0.35} C${cx} ${cy - s * 0.48}, ${cx + s * 0.12} ${cy - s * 0.8}, ${cx + s * 0.45} ${cy - s * 0.8} C${cx + s * 1.1} ${cy - s * 0.8}, ${cx + s * 1.1} ${cy + s * 0.1}, ${cx} ${cy + s * 0.85}Z`;
}

function pearlLoop(points, fillId = "pearlGrad", r = 9.5) {
  return points
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${fillId})" stroke="#ffffff" stroke-width="0.9"/>`)
    .join("");
}

function pearlBow(cx, cy) {
  return `
    <g>
      <path d="M${cx - 4} ${cy} C${cx - 28} ${cy - 20}, ${cx - 32} ${cy + 14}, ${cx - 4} ${cy + 4}" fill="url(#pearlGrad)" stroke="#d9cfc7" stroke-width="1.2"/>
      <path d="M${cx + 4} ${cy} C${cx + 28} ${cy - 20}, ${cx + 32} ${cy + 14}, ${cx + 4} ${cy + 4}" fill="url(#pearlGrad)" stroke="#d9cfc7" stroke-width="1.2"/>
      ${pearlLoop([[cx - 18, cy - 5], [cx - 23, cy + 2], [cx - 14, cy + 5], [cx + 18, cy - 5], [cx + 23, cy + 2], [cx + 14, cy + 5]], "pearlGrad", 4.6)}
      <circle cx="${cx}" cy="${cy + 1}" r="6.5" fill="url(#pearlGrad)" stroke="#e5dcd5" stroke-width="1"/>
    </g>
  `;
}

const PRODUCTS = [
  // === 5 MẪU CHARM ĐIỆN THOẠI ===
  {
    id: "charm-ngoc-trai-no-hong",
    name: "Charm Ngọc Trai Nơ Hồng",
    category: "charm",
    categoryLabel: "Charm điện thoại",
    price: 45000,
    badge: "Bán chạy",
    description: "Dây ngọc trai hồng phấn kết hợp nơ hạt ngọc trai trắng tinh tế và móc tim bạc nhỏ xinh.",
    image: buildSvgDataUri("#FFF2F6", "#FFE0EB", `
      ${phoneStrapLoop(120, 18)}
      ${pearlBow(120, 74)}
      ${pearlLoop([
        [98, 96], [86, 114], [79, 134], [79, 155], [86, 174], [100, 189],
        [120, 195], [140, 189], [154, 174], [161, 155], [161, 134], [154, 114], [142, 96]
      ], "pinkPearlGrad", 9)}
      <line x1="120" y1="84" x2="120" y2="126" stroke="#b5c0cf" stroke-width="2" stroke-dasharray="2 2"/>
      <path d="${heartPath(120, 134, 11)}" fill="url(#silverGrad)"/>
    `)
  },
  {
    id: "charm-tho-con-no-pastel",
    name: "Charm Thỏ Con & Nơ Pastel",
    category: "charm",
    categoryLabel: "Charm điện thoại",
    price: 38000,
    badge: "Mới về",
    description: "Charm dáng thả có nơ xanh trong suốt, hạt mặt bé thỏ trắng cùng ngôi sao bạc lấp lánh.",
    image: buildSvgDataUri("#EEF6FF", "#DCEBFF", `
      ${phoneStrapLoop(120, 16)}
      <!-- Nơ pastel xanh -->
      <path d="M120 72 C95 56, 90 86, 116 77 M120 72 C145 56, 150 86, 124 77" fill="url(#blueBeadGrad)" stroke="#88b5e6" stroke-width="1.3"/>
      <circle cx="120" cy="74" r="5" fill="#ffffff" stroke="#88b5e6" stroke-width="1.2"/>
      <!-- Dây thả giữa -->
      <line x1="120" y1="79" x2="120" y2="188" stroke="#aeb9c9" stroke-width="2"/>
      <circle cx="120" cy="96" r="7" fill="url(#blueBeadGrad)"/>
      <path d="${starPath(120, 118, 13, 6)}" fill="#ffffff" stroke="#8cb9e8" stroke-width="2"/>
      <circle cx="120" cy="140" r="8" fill="url(#lilacBeadGrad)"/>
      <!-- Hạt thỏ con -->
      <ellipse cx="114" cy="153" rx="3.2" ry="7" fill="#fffdf9" stroke="#d9cfc7" stroke-width="1"/>
      <ellipse cx="126" cy="153" rx="3.2" ry="7" fill="#fffdf9" stroke="#d9cfc7" stroke-width="1"/>
      <circle cx="120" cy="165" r="10.5" fill="#fffdf9" stroke="#d9cfc7" stroke-width="1.2"/>
      <circle cx="116" cy="164" r="1.3" fill="#5e5258"/>
      <circle cx="124" cy="164" r="1.3" fill="#5e5258"/>
      <circle cx="120" cy="167" r="1.2" fill="#f29cb5"/>
      <!-- Sao cuối dây -->
      <path d="${starPath(120, 192, 11, 5)}" fill="url(#silverGrad)"/>
      <!-- Dây thả phụ bên phải -->
      <line x1="126" y1="84" x2="164" y2="156" stroke="#aeb9c9" stroke-width="1.8"/>
      ${pearlLoop([[134, 98], [142, 113], [150, 128], [158, 143]], "pearlGrad", 6)}
      <path d="${starPath(166, 160, 8, 3.8)}" fill="url(#silverGrad)"/>
    `)
  },
  {
    id: "charm-ngoi-sao-xa-cu",
    name: "Charm Ngôi Sao Ánh Xà Cừ",
    category: "charm",
    categoryLabel: "Charm điện thoại",
    price: 42000,
    badge: "Yêu thích",
    description: "Ngọc trai ánh sữa phối cùng hạt ngôi sao hồng xà cừ dịu dàng, hợp mọi dòng ốp lưng.",
    image: buildSvgDataUri("#FFF8F3", "#FFE8F0", `
      ${phoneStrapLoop(120, 18)}
      ${pearlLoop([
        [105, 76], [92, 92], [82, 112], [79, 134], [83, 156], [95, 175],
        [113, 187], [133, 185], [150, 172], [159, 152], [160, 130], [152, 108], [140, 89], [129, 75]
      ], "pearlGrad", 8.5)}
      <path d="${starPath(81, 132, 14, 6.5)}" fill="url(#pinkPearlGrad)" stroke="#ffffff" stroke-width="1.2"/>
      <path d="${starPath(152, 164, 14, 6.5)}" fill="url(#pinkPearlGrad)" stroke="#ffffff" stroke-width="1.2"/>
      <circle cx="94" cy="173" r="6.5" fill="#ffb8cf"/>
      <circle cx="152" cy="108" r="6.5" fill="#ffb8cf"/>
    `)
  },
  {
    id: "charm-sao-kem-da-sua",
    name: "Charm Sao Kem & Đá Sữa",
    category: "charm",
    categoryLabel: "Charm điện thoại",
    price: 48000,
    badge: "Hàn Quốc",
    description: "Tone kem bơ kết hợp hạt đá sữa trong veo và hai ngôi sao pastel nhẹ nhàng, thanh lịch.",
    image: buildSvgDataUri("#F2F7FF", "#FFF6E5", `
      ${phoneStrapLoop(120, 18)}
      ${pearlLoop([
        [105, 76], [92, 94], [82, 116], [79, 139], [85, 162], [100, 181],
        [120, 190], [141, 182], [155, 163], [161, 140], [158, 117], [148, 95], [135, 77]
      ], "creamBeadGrad", 8.5)}
      <circle cx="92" cy="94" r="8.5" fill="url(#blueBeadGrad)"/>
      <circle cx="141" cy="182" r="8.5" fill="url(#blueBeadGrad)"/>
      <circle cx="120" cy="190" r="10.5" fill="url(#pearlGrad)"/>
      <path d="${starPath(81, 134, 14, 6.5)}" fill="#ffe89e" stroke="#ffffff" stroke-width="1.4"/>
      <path d="${starPath(156, 122, 13, 6)}" fill="#fff6d4" stroke="#e4d29a" stroke-width="1.2"/>
    `)
  },
  {
    id: "charm-buom-ngoc-trai-xanh",
    name: "Charm Bướm Ngọc Trai Xanh Baby",
    category: "charm",
    categoryLabel: "Charm điện thoại",
    price: 35000,
    badge: "Giá xinh",
    description: "Chuỗi hạt ngọc trai trắng xen kẽ charm bướm xanh baby, trái tim nhỏ và pha lê trong.",
    image: buildSvgDataUri("#EAF5FF", "#D8ECFF", `
      ${phoneStrapLoop(120, 18)}
      ${pearlLoop([
        [104, 77], [90, 95], [81, 117], [79, 141], [86, 164], [102, 182],
        [122, 190], [143, 182], [156, 163], [161, 140], [156, 116], [146, 95], [134, 77]
      ], "pearlGrad", 8.2)}
      <circle cx="90" cy="95" r="8" fill="url(#blueBeadGrad)"/>
      <circle cx="156" cy="116" r="8" fill="url(#blueBeadGrad)"/>
      <!-- Bướm xanh baby -->
      <g transform="translate(80 144)">
        <ellipse cx="-7" cy="-5" rx="8" ry="6" fill="url(#blueBeadGrad)" stroke="#ffffff" stroke-width="1"/>
        <ellipse cx="7" cy="-5" rx="8" ry="6" fill="url(#blueBeadGrad)" stroke="#ffffff" stroke-width="1"/>
        <ellipse cx="-6" cy="5" rx="6" ry="4.5" fill="url(#blueBeadGrad)" stroke="#ffffff" stroke-width="1"/>
        <ellipse cx="6" cy="5" rx="6" ry="4.5" fill="url(#blueBeadGrad)" stroke="#ffffff" stroke-width="1"/>
        <rect x="-1.5" y="-6" width="3" height="12" rx="1.5" fill="#7aa6d6"/>
      </g>
      <path d="${heartPath(143, 182, 11)}" fill="#9fd0ff" stroke="#ffffff" stroke-width="1.3"/>
      <path d="${starPath(158, 142, 11, 5)}" fill="#bfe0ff" stroke="#ffffff" stroke-width="1.2"/>
    `)
  },

  // === 5 MẪU MÓC KHÓA HANDMADE ===
  {
    id: "moc-khoa-no-ngoc-trai-tim-bac",
    name: "Móc Khóa Nơ Ngọc Trai Tim Bạc",
    category: "keychain",
    categoryLabel: "Móc khóa handmade",
    price: 49000,
    badge: "Nổi bật",
    description: "Móc khóa hình trái tim bạc kết hợp nơ ngọc trai trắng sang xịn, gắn túi xách hay AirPods đều xinh.",
    image: buildSvgDataUri("#FFF0F5", "#F5E8FF", `
      ${keychainHeartClasp(120, 18)}
      ${pearlBow(120, 74)}
      ${pearlLoop([
        [98, 97], [86, 116], [80, 138], [84, 161], [98, 180], [120, 189],
        [142, 180], [156, 161], [160, 138], [154, 116], [142, 97]
      ], "pearlGrad", 9)}
      <line x1="120" y1="84" x2="120" y2="128" stroke="#b3becd" stroke-width="2"/>
      <path d="${heartPath(120, 136, 12)}" fill="url(#silverGrad)"/>
    `)
  },
  {
    id: "moc-khoa-be-tho-ngoi-sao-xanh",
    name: "Móc Khóa Bé Thỏ & Ngôi Sao Xanh",
    category: "keychain",
    categoryLabel: "Móc khóa handmade",
    price: 39000,
    badge: "Cute",
    description: "Móc khóa dây thả có hạt bé thỏ trắng, nơ xanh pastel và charm sao, nhẹ gọn treo chìa khóa xe.",
    image: buildSvgDataUri("#EAF4FF", "#E5F8FF", `
      ${keychainHeartClasp(120, 18)}
      <path d="M120 72 C95 56, 90 86, 116 77 M120 72 C145 56, 150 86, 124 77" fill="url(#blueBeadGrad)" stroke="#88b5e6" stroke-width="1.3"/>
      <circle cx="120" cy="74" r="5" fill="#ffffff" stroke="#88b5e6" stroke-width="1.2"/>
      <line x1="120" y1="79" x2="120" y2="188" stroke="#aeb9c9" stroke-width="2"/>
      <circle cx="120" cy="100" r="8" fill="url(#blueBeadGrad)"/>
      <ellipse cx="114" cy="119" rx="3.4" ry="7.5" fill="#fffdf9" stroke="#d9cfc7" stroke-width="1"/>
      <ellipse cx="126" cy="119" rx="3.4" ry="7.5" fill="#fffdf9" stroke="#d9cfc7" stroke-width="1"/>
      <circle cx="120" cy="132" r="11.5" fill="#fffdf9" stroke="#d9cfc7" stroke-width="1.2"/>
      <circle cx="116" cy="131" r="1.4" fill="#5e5258"/>
      <circle cx="124" cy="131" r="1.4" fill="#5e5258"/>
      <circle cx="120" cy="134" r="1.3" fill="#f29cb5"/>
      <circle cx="120" cy="156" r="7.5" fill="url(#pearlGrad)"/>
      <path d="${starPath(120, 182, 13, 6)}" fill="url(#blueBeadGrad)" stroke="#ffffff" stroke-width="1.3"/>
    `)
  },
  {
    id: "moc-khoa-sao-pastel-mong-mo",
    name: "Móc Khóa Sao Pastel Mộng Mơ",
    category: "keychain",
    categoryLabel: "Móc khóa handmade",
    price: 32000,
    badge: "Tiết kiệm",
    description: "Hạt cườm pha lê trong veo kết hợp charm ngôi sao tím oải hương và hồng pastel dịu mắt.",
    image: buildSvgDataUri("#F5EEFF", "#FFEAF3", `
      ${keychainHeartClasp(120, 18)}
      <line x1="120" y1="53" x2="120" y2="184" stroke="#b9c3d1" stroke-width="2"/>
      <circle cx="120" cy="70" r="8.5" fill="url(#lilacBeadGrad)"/>
      <circle cx="120" cy="92" r="7" fill="url(#pearlGrad)"/>
      <path d="${starPath(120, 118, 16, 7.5)}" fill="url(#lilacBeadGrad)" stroke="#ffffff" stroke-width="1.5"/>
      <circle cx="120" cy="144" r="7.5" fill="url(#pinkPearlGrad)"/>
      <path d="${starPath(120, 174, 15, 7)}" fill="url(#pinkPearlGrad)" stroke="#ffffff" stroke-width="1.5"/>
      <!-- Nhánh phụ trái -->
      <line x1="116" y1="88" x2="88" y2="148" stroke="#b9c3d1" stroke-width="1.8"/>
      <circle cx="101" cy="118" r="6" fill="url(#pearlGrad)"/>
      <path d="${heartPath(86, 152, 10)}" fill="url(#lilacBeadGrad)" stroke="#ffffff" stroke-width="1.2"/>
    `)
  },
  {
    id: "moc-khoa-ngoc-trai-hoa-cuc",
    name: "Móc Khóa Ngọc Trai Hoa Nhỏ Kem Sữa",
    category: "keychain",
    categoryLabel: "Móc khóa handmade",
    price: 44000,
    badge: "Thanh lịch",
    description: "Vòng móc khóa ngọc trai kem điểm xuyết bông hoa cúc nhỏ xinh, hợp móc balo và ví cầm tay.",
    image: buildSvgDataUri("#FFFBF2", "#FFF0E2", `
      ${keychainHeartClasp(120, 18)}
      ${pearlLoop([
        [104, 70], [90, 88], [82, 110], [82, 134], [90, 156], [105, 174],
        [124, 180], [143, 172], [156, 153], [159, 130], [154, 106], [142, 86], [131, 70]
      ], "pearlGrad", 8.5)}
      <!-- Hoa cúc kem 1 -->
      <g transform="translate(83 128)">
        <circle cx="0" cy="-7" r="4.5" fill="#fffdf9" stroke="#e4d6c5" stroke-width="0.8"/>
        <circle cx="7" cy="-2" r="4.5" fill="#fffdf9" stroke="#e4d6c5" stroke-width="0.8"/>
        <circle cx="4.5" cy="6" r="4.5" fill="#fffdf9" stroke="#e4d6c5" stroke-width="0.8"/>
        <circle cx="-4.5" cy="6" r="4.5" fill="#fffdf9" stroke="#e4d6c5" stroke-width="0.8"/>
        <circle cx="-7" cy="-2" r="4.5" fill="#fffdf9" stroke="#e4d6c5" stroke-width="0.8"/>
        <circle cx="0" cy="0.5" r="4" fill="#ffe18c"/>
      </g>
      <!-- Hoa cúc kem 2 -->
      <g transform="translate(154 148)">
        <circle cx="0" cy="-6.5" r="4.2" fill="#fffdf9" stroke="#e4d6c5" stroke-width="0.8"/>
        <circle cx="6.5" cy="-2" r="4.2" fill="#fffdf9" stroke="#e4d6c5" stroke-width="0.8"/>
        <circle cx="4" cy="5.5" r="4.2" fill="#fffdf9" stroke="#e4d6c5" stroke-width="0.8"/>
        <circle cx="-4" cy="5.5" r="4.2" fill="#fffdf9" stroke="#e4d6c5" stroke-width="0.8"/>
        <circle cx="-6.5" cy="-2" r="4.2" fill="#fffdf9" stroke="#e4d6c5" stroke-width="0.8"/>
        <circle cx="0" cy="0.5" r="3.8" fill="#ffe18c"/>
      </g>
    `)
  },
  {
    id: "moc-khoa-trai-tim-xanh-baby",
    name: "Móc Khóa Trái Tim Xanh Baby",
    category: "keychain",
    categoryLabel: "Móc khóa handmade",
    price: 30000,
    badge: "Best Price",
    description: "Thiết kế tối giản với charm trái tim xanh baby trong trẻo, ngọc trai tròn và hạt bạc nhỏ.",
    image: buildSvgDataUri("#EAF5FF", "#F5FAFF", `
      ${keychainHeartClasp(120, 18)}
      <line x1="120" y1="53" x2="120" y2="178" stroke="#b3c0d1" stroke-width="2.2"/>
      <circle cx="120" cy="70" r="8" fill="url(#pearlGrad)"/>
      <circle cx="120" cy="87" r="4.5" fill="url(#silverGrad)"/>
      <circle cx="120" cy="105" r="8.5" fill="url(#blueBeadGrad)"/>
      <circle cx="120" cy="123" r="4.5" fill="url(#silverGrad)"/>
      <circle cx="120" cy="141" r="8" fill="url(#pearlGrad)"/>
      <path d="${heartPath(120, 172, 16)}" fill="url(#blueBeadGrad)" stroke="#ffffff" stroke-width="1.6"/>
    `)
  }
];
