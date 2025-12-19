export const cTipJarAbi = [
  { "type":"constructor","inputs":[
      { "name":"cusd","type":"address","internalType":"address" },
      { "name":"owner","type":"address","internalType":"address" }
    ],"stateMutability":"nonpayable"
  },
  { "type":"function","name":"I_CUSD","inputs":[],"outputs":[
      { "name":"","type":"address","internalType":"contract IERC20" }
    ],"stateMutability":"view"
  },
  { "type":"function","name":"I_OWNER","inputs":[],"outputs":[
      { "name":"","type":"address","internalType":"address" }
    ],"stateMutability":"view"
  },
  { "type":"function","name":"tip","inputs":[
      { "name":"amount","type":"uint256","internalType":"uint256" }
    ],"outputs":[],"stateMutability":"nonpayable"
  },
  { "type":"function","name":"tipsFrom","inputs":[
      { "name":"tipper","type":"address","internalType":"address" }
    ],"outputs":[
      { "name":"","type":"uint256","internalType":"uint256" }
    ],"stateMutability":"view"
  },
  { "type":"function","name":"totalReceived","inputs":[],"outputs":[
      { "name":"","type":"uint256","internalType":"uint256" }
    ],"stateMutability":"view"
  },
  { "type":"function","name":"withdraw","inputs":[
      { "name":"amount","type":"uint256","internalType":"uint256" }
    ],"outputs":[],"stateMutability":"nonpayable"
  },
  { "type":"function","name":"withdrawAll","inputs":[],"outputs":[],"stateMutability":"nonpayable"
  },
  { "type":"event","name":"Tipped","inputs":[
      { "name":"from","type":"address","indexed":true,"internalType":"address" },
      { "name":"amount","type":"uint256","indexed":false,"internalType":"uint256" }
    ],"anonymous":false
  },
  { "type":"event","name":"Withdrawn","inputs":[
      { "name":"to","type":"address","indexed":true,"internalType":"address" },
      { "name":"amount","type":"uint256","indexed":false,"internalType":"uint256" }
    ],"anonymous":false
  },
  { "type":"error","name":"cTipJar__InsufficientBalance","inputs":[] },
  { "type":"error","name":"cTipJar__InvalidAddress","inputs":[] },
  { "type":"error","name":"cTipJar__NoFundsToWithdraw","inputs":[] },
  { "type":"error","name":"cTipJar__NotOwner","inputs":[] },
  { "type":"error","name":"cTipJar__TransferFailed","inputs":[] },
  { "type":"error","name":"cTipJar__ZeroAmount","inputs":[] }
] as const
