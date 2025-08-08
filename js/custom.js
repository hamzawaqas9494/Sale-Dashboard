
function $(selector) {
  return document.querySelector(selector)
}

function find(el, selector) {
  let finded
  return (finded = el.querySelector(selector)) ? finded : null
}

function siblings(el) {
  const siblings = []
  for (let sibling of el.parentNode.children) {
    if (sibling !== el) {
      siblings.push(sibling)
    }
  }
  return siblings
}

const showAsideBtn = $('.show-side-btn')
const sidebar = $('.sidebar')
const wrapper = $('#wrapper')

showAsideBtn.addEventListener('click', function () {
  $(`#${this.dataset.show}`).classList.toggle('show-sidebar')
  wrapper.classList.toggle('fullwidth')
})



window.addEventListener('resize', function () {
  if (window.innerWidth <992) {
    sidebar.classList.add('show-sidebar')
  }else{
    sidebar.classList.remove('show-sidebar')
  }
})
// dropdown menu in the side nav
var slideNavDropdown = $('.sidebar-dropdown');

$('.sidebar .categories').addEventListener('click', function (event) {
  event.preventDefault()

  const item = event.target.closest('.has-dropdown')

  if (! item) {
    return
  }

  item.classList.toggle('opened')

  siblings(item).forEach(sibling => {
    sibling.classList.remove('opened')
  })

  if (item.classList.contains('opened')) {
    const toOpen = find(item, '.sidebar-dropdown')

    if (toOpen) {
      toOpen.classList.add('active')
    }

    siblings(item).forEach(sibling => {
      const toClose = find(sibling, '.sidebar-dropdown')

      if (toClose) {
        toClose.classList.remove('active')
      }
    })
  } else {
    find(item, '.sidebar-dropdown').classList.toggle('active')
  }
})

$('.sidebar .close-aside').addEventListener('click', function () {
  $(`#${this.dataset.close}`).classList.add('show-sidebar')
    wrapper.classList.toggle('fullwidth')
  wrapper.classList.remove('margin')
})


// tabbing
function openCity(evt, cityName) {
var i, tabcontent, tablinks;
tabcontent = document.getElementsByClassName("tabcontent");
for (i = 0; i < tabcontent.length; i++) {
tabcontent[i].style.display = "none";
}
tablinks = document.getElementsByClassName("tablinks");
for (i = 0; i < tablinks.length; i++) {
tablinks[i].className = tablinks[i].className.replace(" active", "");
}
document.getElementById(cityName).style.display = "block";
evt.currentTarget.className += " active";
}
// Get the element with id="defaultOpen" and click on it
document.getElementById("defaultOpen").click();





// chart
var barChartData = {

 labels: ["1 jan", "", "", "","5 jan", "", "", "", "","10 jan", "", "", "", "","15 jan", "", "", "", "","20 jan", "", "", "", "","25 jan", "", "", "", "", "30 jan"],
  datasets: [
    { 

      label: "Number of sales",
      backgroundColor: "#6C5DD3",
      data: [10, 10, 8, 7, 6, 12, 13, 5, 5, 6, 10, 10, 13, 7, 14, 14, 6, 3, 8, 8, 3, 5, 6, 13, 15, 16, 7, 3, 5, 6],
      borderRadius: 30,
    },
    {
      label: "Total Revenue",
        // backgroundColor: "gray",
      data: [20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20],
    }
  ]
};

var chartOptions = {
  // by defult true
  responsive: true, 
  maintainAspectRatio:false,
plugins: {
          legend: {
            position: 'bottom',
            display:false
          },
          // title: {
          // display: true,
          // text: 'SALES REPORT',
          // color: '#000',
          // position: 'top',
          // align:'start',
          // padding: {
          //     top: 10,
          //     bottom: 20,
          //     right:30
          // },
        
          // },
        },
interaction: {
          intersect: false,
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
            padding: 5,
            stacked: true,
          },
          y: [{
            stacked: true,
            beginAtZero: true,
          }]
        }
}
Chart.defaults.font.weight = 800;
window.onload = function() {
  var ctx = document.getElementById("canvas").getContext("2d");
  window.myBar = new Chart(ctx, {
    type: 'bar',
    data: barChartData,
    options: chartOptions
  });

};




// them

 // function to set a given theme/color-scheme
        function setTheme(themeName) {
            console.log(themeName,"themeName")
            localStorage.setItem('theme', themeName);
            document.documentElement.className = themeName;
        }

        // function to toggle between light and dark theme
        function toggleTheme() {
            if (localStorage.getItem('theme') === 'theme-light') {
                setTheme('theme-dark');
            } else {
                setTheme('theme-light');
            }
        }

        // Immediately invoked function to set the theme on initial load
        (function () {
            if (localStorage.getItem('theme') === 'theme-light') {
                setTheme('theme-dark');
                document.getElementById('slider').checked = false;
            } else {
                setTheme('theme-dark');
              document.getElementById('slider').checked = false;
            }
        })();