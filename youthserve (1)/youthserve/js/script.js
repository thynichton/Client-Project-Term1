// ---------- data for the cards ----------
var opportunities = [
  {
    initials: "GC",
    color: "#d8ebdd",
    category: "Environment",
    title: "Community Beach Cleanup",
    org: "Green Cambodia",
    desc: "Join a team of young changemakers restoring Kep's coastline and protecting marine life.",
    location: "Kep, Cambodia",
    duration: "1 day",
    deadline: "May 28",
    saved: false
  },
  {
    initials: "EA",
    color: "#fbe9c0",
    category: "Education",
    title: "English Teaching Volunteer",
    org: "Education for All",
    desc: "Support engaging after-school English lessons for students in local communities.",
    location: "Phnom Penh",
    duration: "8 weeks",
    deadline: "June 04",
    saved: true
  },
  {
    initials: "PR",
    color: "#f7ddd1",
    category: "Animal Welfare",
    title: "Animal Shelter Assistant",
    org: "Paw Rescue",
    desc: "Help care for rescued animals and create adoption content to help them find homes.",
    location: "Siem Reap",
    duration: "4 weeks",
    deadline: "June 12",
    saved: false
  },
  {
    initials: "YC",
    color: "#e4e0f5",
    category: "Events & Culture",
    title: "Youth Event Volunteer",
    org: "Youth Connect",
    desc: "Help deliver a national youth leadership forum through logistics and guest support.",
    location: "Remote & Phnom Penh",
    duration: "2 weeks",
    deadline: "June 18",
    saved: true
  }
];

// ---------- small icons saved in variables ----------
var pinIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>';

var clockIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>';

var arrowIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';

function bookmarkIcon(filled) {
  var fill = filled ? "currentColor" : "none";
  return '<svg width="24" height="24" viewBox="0 0 24 24" fill="' + fill + '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>';
}

// ---------- show the cards on the page ----------
var cardsBox = document.getElementById("cards");

function showCards() {
  var html = "";

  for (var i = 0; i < opportunities.length; i++) {
    var item = opportunities[i];

    var savedClass = "";
    if (item.saved == true) {
      savedClass = " saved";
    }

    html += '<div class="card">';
    html += '  <div class="card-top">';
    html += '    <div class="card-icon" style="background:' + item.color + ';">' + item.initials + '</div>';
    html += '    <button class="save-btn' + savedClass + '" onclick="toggleSave(' + i + ')">' + bookmarkIcon(item.saved) + '</button>';
    html += '  </div>';
    html += '  <span class="category">' + item.category + '</span>';
    html += '  <h3>' + item.title + '</h3>';
    html += '  <p class="org">' + item.org + '</p>';
    html += '  <p class="desc">' + item.desc + '</p>';
    html += '  <div class="meta">';
    html += '    <div class="meta-row">' + pinIcon + '<span>' + item.location + '</span></div>';
    html += '    <div class="meta-row">' + clockIcon + '<span>' + item.duration + '</span><span class="dot">&bull;</span><span>Deadline ' + item.deadline + '</span></div>';
    html += '  </div>';
    html += '  <a href="#" class="details-btn">View Details ' + arrowIcon + '</a>';
    html += '</div>';
  }

  cardsBox.innerHTML = html;
}

// click the bookmark to save / unsave
function toggleSave(index) {
  if (opportunities[index].saved == true) {
    opportunities[index].saved = false;
  } else {
    opportunities[index].saved = true;
  }
  showCards();
}

showCards();

// ---------- profile dropdown ----------
var profile = document.getElementById("profile");
var dropdown = document.getElementById("dropdown");

profile.addEventListener("click", function (event) {
  event.stopPropagation();
  dropdown.classList.toggle("show");
});

// click anywhere else to close the dropdown
document.addEventListener("click", function () {
  dropdown.classList.remove("show");
});
