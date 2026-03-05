<template>
    <div class="leftcommon-page container-fluid">
        <div class="row">
            <div class="left-col col-lg-4 col-md-4 bg-gradient-main">
                <div class='post-created-left'>
                    <NuxtLink to="/candidate">
                        <MazBtn class="back-btn" left-icon="back-cheveron">Back</MazBtn>
                    </NuxtLink>
                    <div class="cd-image">
                        <img v-if="profilePic" :src="profilePic" alt="pfp" referrerpolicy="no-referrer" class="pfp">
                        <MazAvatar v-else :caption="name" size="4rem" rounded-size="xl" />
                    </div>
                    <div class="cd-title">
                        <span>{{ title }}</span>
                        <h1>{{ name }}</h1>
                    </div>
                    <div class="cd-list">
                        <div class="cdl-icon-text">
                            <div class="cdl-icon">
                                <img src="/icons/mail.svg" alt="">
                            </div>
                            <p class="cdl-text">{{ email }}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="right-col col-lg-8 col-md-8 scrollable">
                <slot />
            </div>
        </div>
    </div>
</template>

<script>
import { isAuthorizedUser } from '~/services/utils';

export default {
    data() {
        return {
            userId: "",
            name: "",
            email: "",
            role: "",
            title: this.$route.query.title || "",
            profilePic: null
        }
    },
    async mounted() {
        let currentUser = localStorage?.getItem('user');
        let currentParsedUser = {};
        if (currentUser) {
            currentParsedUser = JSON.parse(currentUser);
            this.name = currentParsedUser.name
            this.email = currentParsedUser.email
            this.userId = currentParsedUser?._id;
            this.profilePic = currentParsedUser.profilePic
        }
        const page = this.$route.path
        const { isAuthorized, role } = await isAuthorizedUser(this.userId, page);
        this.role = role
        if (!isAuthorized) {
            console.log(`Unauthorized access for role: ${role} for page ${page}`);
        } else {
            console.log(`User is authorized with role: ${role} for page ${page}`);
        }
    },
}
</script>

<style scoped>
.pfp {
    width: 350px;
}
</style>