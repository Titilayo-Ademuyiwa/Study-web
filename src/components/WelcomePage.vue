<script>
    export default{
        name : "WelcomePage",
        props: ["name"],
        data(){
            return{
                time: "",
                timer: null
            };
        },
        methods:{
            updateTime(){
                const now = new Date();
                let hours = now.getHours();
                let minutes = now.getMinutes();
                let seconds = now.getSeconds();
                hours = hours < 10 ? "0" + hours : hours;
                minutes = minutes < 10 ? "0" + minutes : minutes;
                seconds = seconds < 10 ? "0" + seconds : seconds;
                this.time = `${hours}:${minutes}:${seconds}`;
            }
        },
        mounted(){
            this.updateTime();
            this.timer = setInterval(this.updateTime, 1000);
        },
        beforeUnmount(){
            clearInterval(this.timer);
        }
    }
</script>

<template>
    <div>
        <h1>{{ time}}</h1>
        <h1>Welcome, {{ name }}</h1>
        <div>
            <button @click="$emit('continueToSubjects')">SUBJECTS</button>
        </div>
    </div>
</template>

<style scoped>
</style>
