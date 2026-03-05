<template>
  <div class="chathome-page videocall-wrapper">
    <nav class="navbar navbar-expand-lg bg-body-tertiary">
      <div class="container-fluid position-relative">
        <a class="navbar-brand" href="#">
          <img src="/assets/logo-light.png" alt="" />
        </a>
        <div class="collapse navbar-collapse mx-auto center-bar" id="navbarSupportedContent">
          <ul class="navbar-nav">
            <li>
              <div class="cols">
                <h1>10</h1>
                <div class="right-dtls">
                  <label>MINUTS</label>
                  <p>Duration</p>
                </div>
              </div>
            </li>
            <li>
              <div class="cols">
                <h1>12</h1>
                <div class="right-dtls">
                  <label>AVERAGE</label>
                  <p>Questions</p>
                </div>
              </div>
            </li>
            <li>
              <div class="cols">
                <div class="right-dtls">
                  <label>JOB TITLE</label>
                  <p>Frontend Developer</p>
                </div>
              </div>
            </li>
            <li>
              <div class="cols">
                <div class="right-dtls">
                  <label>COMPANY</label>
                  <p>Smartslide.ai</p>
                </div>
              </div>
            </li>
          </ul>
        </div>
        <div>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <svg width="4" height="16" viewBox="0 0 4 16" fill="none">
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M1.99695 3.99402C3.09985 3.99402 3.99402 3.09991 3.99402 1.99701C3.99402 0.894104 3.09985 0 1.99695 0C0.894043 0 0 0.894104 0 1.99701C0 3.09991 0.894043 3.99402 1.99695 3.99402ZM1.99695 9.98602C3.09985 9.98602 3.99402 9.09192 3.99402 7.98901C3.99402 6.88611 3.09985 5.992 1.99695 5.992C0.894043 5.992 0 6.88611 0 7.98901C0 9.09192 0.894043 9.98602 1.99695 9.98602ZM3.99402 13.98C3.99402 15.0829 3.09985 15.977 1.99695 15.977C0.894043 15.977 0 15.0829 0 13.98C0 12.8771 0.894043 11.983 1.99695 11.983C3.09985 11.983 3.99402 12.8771 3.99402 13.98Z"
                fill="black" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
    <div class="videocall-main">
      <img class="video-area" src="/assets/vcall.png" alt="" />
      <div class="bottom-text"><span>© Powered</span> by Nenzy.ai</div>
      <div class="video-bottom-bar">
        <div class="myface">
          <img src="/assets/myface.png" alt="" />
        </div>
        <div class="center-action">
          <button class="active" data-bs-custom-class="vcallaction-tooltip" data-bs-toggle="tooltip"
            data-bs-placement="top" title="Mute">
            <img src="/assets/icons/audio.svg" alt="" />
          </button>
          <button data-bs-custom-class="vcallaction-tooltip" data-bs-toggle="tooltip" data-bs-placement="top"
            title="Camera">
            <img src="/assets/icons/video.svg" alt="" />
          </button>
          <button data-bs-custom-class="vcallaction-tooltip" data-bs-toggle="tooltip" data-bs-placement="top"
            title="End Call">
            <img src="/assets/icons/phone.svg" alt="" />
          </button>
          <div data-bs-toggle="offcanvas" href="#global-drawer" role="button" aria-controls="offcanvasExample">
            <button data-bs-custom-class="vcallaction-tooltip" data-bs-toggle="tooltip" data-bs-placement="top"
              title="Chat">
              <img src="/assets/icons/chat.svg" alt="" />
            </button>
          </div>
        </div>
        <div class="time-card">
          <div>
            <label>Time Left</label>
            <h3>00:15:04</h3>
          </div>
          <div class="circle-bar">
            <div class="time-progress">
              <div class="progress" data-value="45">
                <span class="progress-left">
                  <span class="progress-bar"></span>
                </span>
                <span class="progress-right">
                  <span class="progress-bar"></span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="offcanvas global-drawer chatdrawer-right offcanvas-end" tabindex="-1" id="global-drawer"
    aria-labelledby="offcanvasExampleLabel">
    <div class="offcanvas-body scrollable">
      <div class="off-body-inner">
        <div class="chatAi-sider">
          <div class="chatboatInner">
            <ul>
              <li class="chat-left">
                <div class="chatuser-img">
                  <img src="public/assets/chat-user.png" alt="ChatImage" />
                </div>
                <div class="chatlist">
                  <div class="message-box">Welcome Aryaa! I’m Nenzy</div>
                  <div class="message-box">Let’s get started</div>
                </div>
                <small class="time-row">1:30 PM</small>
              </li>
              <li class="chat-left">
                <div class="chatuser-img">
                  <img src="public/assets/chat-user.png" alt="ChatImage" />
                </div>
                <div class="chatlist">
                  <div class="message-box">Can you tell me little bit about you ?</div>
                </div>
                <small class="time-row">1:30 PM</small>
              </li>
              <li class="chat-right">
                <div class="chatlist">
                  <div class="message-box">
                    I’m a UI/UX designer with more than 10 years of experience.
                  </div>
                </div>
                <div class="chatuser-img">
                  <img src="public/assets/chat-user.png" alt="ChatImage" />
                </div>
                <small class="time-row">1:30 PM</small>
              </li>
              <li class="chat-left">
                <div class="chatuser-img">
                  <img src="public/assets/chat-user.png" alt="ChatImage" />
                </div>
                <div class="chatlist">
                  <div class="message-box">That’s awesome</div>
                </div>
                <small class="time-row">1:30 PM</small>
              </li>
              <li class="chat-left">
                <div class="chatuser-img">
                  <img src="public/assets/chat-user.png" alt="ChatImage" />
                </div>
                <div class="chatlist">
                  <div class="message-box">Welcome Aryaa! I’m Nenzy</div>
                  <div class="message-box">Let’s get started</div>
                </div>
                <small class="time-row">1:30 PM</small>
              </li>
              <li class="chat-left">
                <div class="chatuser-img">
                  <img src="public/assets/chat-user.png" alt="ChatImage" />
                </div>
                <div class="chatlist">
                  <div class="message-box">Can you tell me little bit about you ?</div>
                </div>
                <small class="time-row">1:30 PM</small>
              </li>
              <li class="chat-right chat-animated">
                <div class="chatlist">
                  <div class="message-box">
                    I’m a UI/UX designer with more than 10 years of experience.
                  </div>
                </div>
                <div class="chatuser-img">
                  <img src="public/assets/chat-user.png" alt="ChatImage" />
                </div>
                <small class="time-row">1:30 PM</small>
              </li>
              <li class="chat-right chat-animated">
                <div class="chatlist">
                  <div class="docs-messages">
                    <div class="docs-card">
                      <div class="left-icon">
                        <img src="/assets/icons/icon-pdf.svg" alt="" />
                      </div>
                      <div class="right-details">
                        <p>Poster design.pdf</p>
                        <label>PDF</label>
                      </div>
                    </div>
                    <div class="docs-card">
                      <div class="left-icon">
                        <img src="/assets/icons/icon-doc.svg" alt="" />
                      </div>
                      <div class="right-details">
                        <p>Aryaa resume.doc</p>
                        <label>doc</label>
                      </div>
                    </div>
                    <div class="docs-card">
                      <div class="left-icon">
                        <img src="/assets/icons/icon-ppt.svg" alt="" />
                      </div>
                      <div class="right-details">
                        <p>Poster design.ppt</p>
                        <label>ppt</label>
                      </div>
                    </div>
                    <div class="docs-card">
                      <div class="left-icon">
                        <img src="/assets/icons/icon-csv.svg" alt="" />
                      </div>
                      <div class="right-details">
                        <p>Aryaa resume.csv</p>
                        <label>csv</label>
                      </div>
                    </div>
                    <div class="docs-card">
                      <div class="left-icon">
                        <img src="/assets/icons/icon-xls.svg" alt="" />
                      </div>
                      <div class="right-details">
                        <p>Poster design.xls</p>
                        <label>xls</label>
                      </div>
                    </div>
                    <div class="docs-card">
                      <div class="left-icon">
                        <img src="/assets/icons/icon-txt.svg" alt="" />
                      </div>
                      <div class="right-details">
                        <p>Aryaa resume.txt</p>
                        <label>txt</label>
                      </div>
                    </div>
                    <div class="docs-card">
                      <div class="left-icon">
                        <img src="/assets/icons/icon-zip.svg" alt="" />
                      </div>
                      <div class="right-details">
                        <p>Images.zip</p>
                        <label>zip</label>
                      </div>
                    </div>
                    <div class="docs-card">
                      <div class="left-icon">
                        <img src="/assets/icons/icon-svg.svg" alt="" />
                      </div>
                      <div class="right-details">
                        <p>Food icon.svg</p>
                        <label>svg</label>
                      </div>
                    </div>
                    <div class="docs-card">
                      <div class="left-icon">
                        <img src="/assets/icons/icon-default.svg" alt="" />
                      </div>
                      <div class="right-details">
                        <p>Default format.xyz</p>
                        <label>PDF</label>
                      </div>
                    </div>
                    <div class="docs-card">
                      <div class="left-icon">
                        <img src="/assets/icons/icon-mp4.svg" alt="" />
                      </div>
                      <div class="right-details">
                        <p>Aryaavideo.mp4</p>
                        <label>mp4</label>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="chatuser-img">
                  <img src="public/assets/chat-user.png" alt="ChatImage" />
                </div>
                <small class="time-row">1:30 PM</small>
              </li>
              <li class="chat-right chat-animated">
                <div class="chatlist">
                  <div class="audio-box">
                    <p>Justin Bieber Baby (2mb)</p>
                    <AVWaveform caps-color="red" src="/sounds/audio.mp3" />
                  </div>
                </div>
                <div class="chatuser-img">
                  <img src="public/assets/chat-user.png" alt="ChatImage" />
                </div>
                <small class="time-row">1:30 PM</small>
              </li>
              <li class="chat-right chat-animated">
                <div class="chatlist">
                  <div class="image-box">
                    <img src="/assets/card-bg2.jpg" alt="" />
                  </div>
                </div>
                <div class="chatuser-img">
                  <img src="public/assets/chat-user.png" alt="ChatImage" />
                </div>
                <small class="time-row">1:30 PM</small>
              </li>
              <li class="chat-left chat-animated">
                <div class="chatuser-img">
                  <img src="public/assets/chat-user.png" alt="ChatImage" />
                </div>
                <div class="chatlist">
                  <div class="message-box">That’s awesome</div>
                </div>
                <small class="time-row">1:30 PM</small>
              </li>
              <li class="end-divider">
                <hr />
                <div class="end-text">INTERVIEW END</div>
              </li>
            </ul>
          </div>
          <div class="message-bottom">
            <div class="messagebottom-left">
              <MazBtn size="sm" color="transparent" outline rounded class="plus-icon"
                data-bs-custom-class="chatattach-tooltip" data-bs-toggle="tooltip" data-bs-placement="top" title='<div class="text-start">
                        <div class="attach-btn"><img src="\icons\file.svg" alt=""> Files</div>
                        <div class="attach-btn"><img src="\icons\image.svg" alt=""> Image </div>
                        <div class="attach-btn"><img src="\icons\video.svg" alt=""> Video</div>
                    </div>' data-bs-html="true">
                <img src="/assets/plus.svg" a;t="" />
              </MazBtn>
              <div class="ver-line"></div>
              <MazBtn size="sm" color="transparent" rounded>
                <svg width="21" height="21" viewBox="0 0 21 21" fill="none">
                  <path fill-rule="evenodd" clip-rule="evenodd"
                    d="M10.4 0C8.34307 0 6.33233 0.609949 4.62206 1.75272C2.91179 2.89548 1.5788 4.51974 0.791644 6.42009C0.00449308 8.32044 -0.201462 10.4115 0.199825 12.4289C0.601111 14.4463 1.59161 16.2994 3.04608 17.7539C4.50055 19.2084 6.35365 20.1989 8.37105 20.6002C10.3885 21.0015 12.4795 20.7955 14.3799 20.0083C16.2803 19.2212 17.9045 17.8882 19.0473 16.1779C20.19 14.4677 20.8 12.4569 20.8 10.4V10.3998C20.7968 7.64261 19.7 4.99924 17.7504 3.0496C15.8007 1.09995 13.1574 0.00322241 10.4002 0H10.4ZM8.6034 1.36795C10.3898 1.01262 12.2414 1.19499 13.9241 1.89199C15.6068 2.589 17.0451 3.76934 18.057 5.28375C19.0689 6.79812 19.609 8.57853 19.609 10.3998C19.6064 12.8415 18.6353 15.1823 16.9088 16.9088C15.1823 18.6353 12.8415 19.6064 10.3998 19.609C8.57852 19.609 6.79811 19.0689 5.28375 18.057C3.76933 17.0451 2.58899 15.6069 1.89199 13.9241C1.19498 12.2414 1.01261 10.3898 1.36794 8.60341C1.72327 6.81704 2.60034 5.17616 3.88825 3.88825C5.17615 2.60035 6.81703 1.72328 8.6034 1.36795ZM7.40406 7.24319C7.13235 7.13065 6.83336 7.1012 6.54491 7.15858C6.25646 7.21595 5.99151 7.35758 5.78355 7.56554C5.57559 7.77349 5.43396 8.03844 5.37658 8.32689C5.3192 8.61535 5.34866 8.91434 5.46121 9.18605C5.57375 9.45776 5.76434 9.69 6.00888 9.85339C6.25341 10.0168 6.54091 10.104 6.83501 10.104H6.83523C7.22937 10.1034 7.60719 9.94658 7.88589 9.66788C8.16459 9.38919 8.32143 9.01137 8.32201 8.61723L8.32201 8.61701C8.32201 8.3229 8.2348 8.03541 8.07141 7.79087C7.90801 7.54634 7.67578 7.35574 7.40406 7.24319ZM6.72173 8.34354C6.77583 8.32113 6.83535 8.31527 6.89276 8.32668C6.95016 8.3381 7.00291 8.3663 7.04431 8.4077C7.08571 8.44911 7.1139 8.50184 7.12532 8.55925C7.13674 8.61667 7.13088 8.67619 7.10848 8.73027C7.08608 8.78436 7.04814 8.8306 6.99946 8.86312C6.95078 8.89564 6.89355 8.91301 6.83501 8.91301C6.75651 8.91301 6.68122 8.88182 6.62571 8.82631C6.5702 8.7708 6.53901 8.69551 6.53901 8.61701C6.53901 8.55846 6.55637 8.50123 6.58889 8.45255C6.62142 8.40388 6.66764 8.36594 6.72173 8.34354ZM13.965 7.13C13.6709 7.13 13.3834 7.21722 13.1389 7.38061C12.8943 7.544 12.7038 7.77623 12.5912 8.04795C12.4787 8.31966 12.4492 8.61866 12.5066 8.90711C12.564 9.19556 12.7056 9.46051 12.9135 9.66847C13.1215 9.87642 13.3864 10.0181 13.6749 10.0754C13.9634 10.1328 14.2624 10.1034 14.5341 9.99081C14.8058 9.87826 15.038 9.68768 15.2014 9.44314C15.3648 9.19861 15.452 8.91111 15.452 8.61701V8.61679C15.4514 8.22265 15.2946 7.84482 15.0159 7.56612C14.7372 7.28742 14.3594 7.13059 13.9652 7.13H13.965ZM13.9073 8.32669C13.9647 8.31527 14.0242 8.32114 14.0783 8.34354C14.1324 8.36595 14.1786 8.40389 14.2111 8.45256C14.2437 8.50124 14.261 8.55847 14.261 8.61701C14.261 8.69551 14.2298 8.7708 14.1743 8.82631C14.1188 8.88182 14.0435 8.91301 13.965 8.91301C13.9065 8.91301 13.8492 8.89565 13.8006 8.86312C13.7519 8.8306 13.714 8.78437 13.6915 8.73028C13.6691 8.67618 13.6633 8.61666 13.6747 8.55925C13.6861 8.50185 13.7143 8.44912 13.7557 8.40771C13.7971 8.3663 13.8499 8.33811 13.9073 8.32669ZM6.42261 12.4698C6.34302 12.4642 6.2631 12.4747 6.1876 12.5006C6.11211 12.5264 6.04259 12.5672 5.98316 12.6205C5.92374 12.6737 5.8756 12.7384 5.84162 12.8106C5.80764 12.8828 5.78851 12.9611 5.78536 13.0408C5.78221 13.1206 5.79511 13.2001 5.82329 13.2748C5.85121 13.3488 5.89358 13.4165 5.9479 13.4739C6.51014 14.0968 7.19681 14.5948 7.96354 14.9357C8.73085 15.2769 9.56125 15.4532 10.401 15.4532C11.2407 15.4532 12.0711 15.2769 12.8385 14.9357C13.6058 14.5945 14.2929 14.096 14.8554 13.4725L14.8557 13.4721C14.908 13.4137 14.9482 13.3457 14.9741 13.2718C15 13.1979 15.0112 13.1196 15.0068 13.0414C15.0025 12.9632 14.9828 12.8867 14.9488 12.8161C14.9149 12.7455 14.8673 12.6824 14.809 12.6302L14.8089 12.6301C14.6911 12.525 14.5365 12.4709 14.3789 12.4797C14.2215 12.4884 14.074 12.5592 13.9687 12.6764C13.5179 13.1754 12.9675 13.5743 12.3529 13.8473C11.7384 14.1203 11.0734 14.2613 10.401 14.2613C9.72855 14.2613 9.06359 14.1203 8.44905 13.8473C7.83525 13.5746 7.28539 13.1764 6.8349 12.6782C6.78382 12.6181 6.72132 12.5688 6.65102 12.5331C6.57987 12.4969 6.5022 12.4754 6.42261 12.4698Z"
                    fill="#010101" />
                </svg>
              </MazBtn>
              <input placeholder="Enter here.." />
            </div>
            <div class="messagebottom-right">
              <MazBtn size="sm" color="transparent" fb icon outline rounded class="mice-btn">
                <svg width="1em" height="1em" fill="none" viewBox="0 0 24 24" style="font-size: 1.3rem">
                  <path
                    d="M12 18.75C15.3137 18.75 18 16.0637 18 12.75V11.25M12 18.75C8.68629 18.75 6 16.0637 6 12.75V11.25M12 18.75V22.5M8.25 22.5H15.75M12 15.75C10.3431 15.75 9 14.4069 9 12.75V4.5C9 2.84315 10.3431 1.5 12 1.5C13.6569 1.5 15 2.84315 15 4.5V12.75C15 14.4069 13.6569 15.75 12 15.75Z"
                    stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
                </svg>
              </MazBtn>
              <MazBtn size="sm" color="black" icon="arrow-left-white">
                <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
                  <path fill-rule="evenodd" clip-rule="evenodd"
                    d="M9.09702 4.5203C9.09702 4.40742 9.07453 4.29566 9.03087 4.19155C8.9873 4.08768 8.92353 3.9935 8.84325 3.9145L5.15072 0.245945L5.14918 0.244447C4.98871 0.0877316 4.77331 0 4.54901 0C4.32472 0 4.1093 0.0877229 3.94883 0.24444L0.253711 3.91456C0.173464 3.99355 0.10971 4.0877 0.0661554 4.19155C0.0224991 4.29564 0 4.4074 0 4.5203C0 4.63321 0.0224991 4.74496 0.0661554 4.84905C0.109817 4.95316 0.173779 5.04752 0.254306 5.12664L0.255845 5.12814C0.417854 5.28459 0.634275 5.37204 0.859505 5.37204C1.08473 5.37204 1.30118 5.28462 1.46319 5.12816L3.69351 2.90793V14.6293L3.69352 14.6309C3.695 14.8583 3.78627 15.0759 3.94747 15.2363C4.10866 15.3967 4.32709 15.4869 4.55449 15.4873C4.66707 15.4873 4.77853 15.465 4.88241 15.4215C4.98627 15.3781 5.08049 15.3145 5.15957 15.2344C5.23865 15.1542 5.30102 15.0592 5.34307 14.9547C5.38488 14.8509 5.40577 14.7397 5.40451 14.6278V2.90666L7.64039 5.12575L7.64183 5.12716C7.80231 5.28388 8.01772 5.37161 8.24201 5.37161C8.46631 5.37161 8.68225 5.28335 8.84272 5.12664C8.92324 5.04752 8.98721 4.95316 9.03087 4.84905C9.07453 4.74495 9.09702 4.63319 9.09702 4.5203Z"
                    fill="white" />
                </svg>
              </MazBtn>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import AOS from "aos";
import "aos/dist/aos.css";

onMounted(() => {
  $(".progress").each(function () {
    var value = $(this).attr("data-value");
    var left = $(this).find(".progress-left .progress-bar");
    var right = $(this).find(".progress-right .progress-bar");

    if (value > 0) {
      if (value <= 50) {
        right.css("transform", "rotate(" + percentageToDegrees(value) + "deg)");
      } else {
        right.css("transform", "rotate(180deg)");
        left.css("transform", "rotate(" + percentageToDegrees(value - 50) + "deg)");
      }
    }
  });

  function percentageToDegrees(percentage) {
    return (percentage / 100) * 360;
  }

  var tooltipTriggerList = [].slice.call(
    document.querySelectorAll('[data-bs-toggle="tooltip"]')
  );
  var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl, {
      trigger: "hover",
    });
  });
});
</script>
